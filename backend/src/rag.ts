import {
  BedrockAgentRuntimeClient,
  RetrieveAndGenerateCommand,
  type Citation as BedrockCitation,
  type RetrievalFilter,
} from '@aws-sdk/client-bedrock-agent-runtime';
import type { ChatRequest, Citation } from './types.js';

export const ABSTENTION = "I couldn't verify that from the NCDC SOP library.";
const SOP_RE = /SOP-(?:00[1-9]|01\d|02[0-4])/;

export function buildFilter(domain?: ChatRequest['domain']): RetrievalFilter | undefined {
  return domain && domain !== 'All' ? { equals: { key: 'domain', value: domain } } : undefined;
}

function safeText(value = '', limit = 500): string { return value.replace(/\s+/g, ' ').trim().slice(0, limit); }

export function normalizeCitations(items: BedrockCitation[] | undefined): Citation[] {
  const seen = new Set<string>();
  const output: Citation[] = [];
  for (const citation of items ?? []) {
    for (const ref of citation.retrievedReferences ?? []) {
      const uri = ref.location?.s3Location?.uri ?? '';
      const excerpt = safeText(ref.content?.text);
      const metadata = ref.metadata ?? {};
      const sopId = String(metadata.sop_id ?? uri.match(SOP_RE)?.[0] ?? 'SOP source');
      const title = String(metadata.title ?? sopId);
      const key = `${sopId}|${excerpt}`;
      if (!excerpt || seen.has(key)) continue;
      seen.add(key);
      output.push({ sopId, title, sourceUri: sopId, excerpt });
    }
  }
  return output.slice(0, 8);
}

export class RagService {
  constructor(private readonly client = new BedrockAgentRuntimeClient({})) {}
  async ask(input: ChatRequest) {
    const knowledgeBaseId = required('KNOWLEDGE_BASE_ID');
    const modelArn = required('GENERATION_MODEL_ARN');
    const filter = buildFilter(input.domain);
    const response = await this.client.send(new RetrieveAndGenerateCommand({
      input: { text: input.question },
      ...(input.sessionId ? { sessionId: input.sessionId } : {}),
      retrieveAndGenerateConfiguration: {
        type: 'KNOWLEDGE_BASE',
        knowledgeBaseConfiguration: {
          knowledgeBaseId, modelArn,
          retrievalConfiguration: { vectorSearchConfiguration: { numberOfResults: 8, ...(filter ? { filter } : {}) } },
          generationConfiguration: {
            inferenceConfig: { textInferenceConfig: { maxTokens: 800, temperature: 0.1, topP: 0.9 } },
          },
        },
      },
    }));
    const citations = normalizeCitations(response.citations);
    const generated = safeText(response.output?.text, 8000);
    const answer = citations.length > 0 && generated ? generated : ABSTENTION;
    return { answer, sessionId: response.sessionId ?? '', citations, abstained: answer === ABSTENTION };
  }
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required configuration: ${name}`);
  return value;
}
