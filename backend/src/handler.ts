import type { APIGatewayProxyEventV2, APIGatewayProxyResultV2, Context } from 'aws-lambda';
import { randomUUID } from 'node:crypto';
import { RagService } from './rag.js';
import { DOMAINS, type ChatRequest } from './types.js';

const rag = new RagService();
const SESSION_RE = /^[A-Za-z0-9._:-]{2,100}$/;
const allowed = new Set(['question', 'sessionId', 'domain']);

export function parseRequest(body: string | undefined): ChatRequest {
  if (!body || Buffer.byteLength(body) > 12_000) throw clientError('INVALID_REQUEST', 'Request body is required.');
  let value: unknown;
  try { value = JSON.parse(body); } catch { throw clientError('INVALID_JSON', 'Request body must be valid JSON.'); }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw clientError('INVALID_REQUEST', 'Request must be an object.');
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some((key) => !allowed.has(key))) throw clientError('UNSUPPORTED_FIELD', 'Request contains an unsupported field.');
  const question = typeof record.question === 'string' ? record.question.trim() : '';
  if (!question || question.length > 2000) throw clientError('INVALID_QUESTION', 'Question must contain 1–2000 characters.');
  if (record.sessionId !== undefined && (typeof record.sessionId !== 'string' || !SESSION_RE.test(record.sessionId))) throw clientError('INVALID_SESSION', 'Session ID is malformed.');
  if (record.domain !== undefined && !DOMAINS.includes(record.domain as any)) throw clientError('INVALID_DOMAIN', 'Domain is unsupported.');
  return { question, ...(record.sessionId ? { sessionId: String(record.sessionId) } : {}), ...(record.domain ? { domain: record.domain as ChatRequest['domain'] } : {}) };
}

function clientError(code: string, message: string) { return Object.assign(new Error(message), { statusCode: 400, code }); }
function json(statusCode: number, body: unknown): APIGatewayProxyResultV2 { return { statusCode, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' }, body: JSON.stringify(body) }; }

export async function handler(event: APIGatewayProxyEventV2, context: Context): Promise<APIGatewayProxyResultV2> {
  const requestId = context.awsRequestId || randomUUID();
  if (event.requestContext.http.method === 'GET' && event.rawPath.endsWith('/health')) return json(200, { status: 'ok' });
  const started = Date.now();
  try {
    const request = parseRequest(event.body);
    const result = await rag.ask(request);
    const latencyMs = Date.now() - started;
    console.log(JSON.stringify({ level: 'INFO', event: 'chat_complete', requestId, latencyMs, abstained: result.abstained, citationCount: result.citations.length }));
    return json(200, { ...result, requestId, latencyMs });
  } catch (error) {
    const known = error as Error & { statusCode?: number; code?: string; name?: string };
    const status = known.statusCode ?? (known.name === 'ThrottlingException' ? 429 : 500);
    const code = known.code ?? (status === 429 ? 'THROTTLED' : 'SERVICE_ERROR');
    console.error(JSON.stringify({ level: 'ERROR', event: 'chat_error', requestId, code, errorType: known.name ?? 'Error', errorMessage: known.message.slice(0, 500) }));
    return json(status, { error: { code, message: status < 500 ? known.message : 'The service could not complete the request.', requestId } });
  }
}
