import { describe, expect, it } from 'vitest';
import { parseRequest } from '../src/handler.js';
import { ABSTENTION, buildFilter, normalizeCitations } from '../src/rag.js';

describe('request validation', () => {
  it('accepts a bounded request', () => expect(parseRequest('{"question":"What next?","domain":"Inbound"}')).toEqual({ question: 'What next?', domain: 'Inbound' }));
  it.each(['', '{', '{"question":""}', '{"question":"ok","extra":1}', '{"question":"ok","sessionId":"!"}', '{"question":"ok","domain":"Finance"}'])('rejects invalid input %s', (body) => expect(() => parseRequest(body)).toThrow());
  it('rejects oversized questions', () => expect(() => parseRequest(JSON.stringify({ question: 'x'.repeat(2001) }))).toThrow());
});

it('builds a domain filter only when selected', () => {
  expect(buildFilter('Inbound')).toEqual({ equals: { key: 'domain', value: 'Inbound' } });
  expect(buildFilter('All')).toBeUndefined();
});

it('deduplicates and redacts citation locations', () => {
  const citations = normalizeCitations([{ retrievedReferences: [{ content: { text: '  Hold   pallet ' }, location: { type: 'S3', s3Location: { uri: 's3://secret/SOP-006-file.md' } }, metadata: { sop_id: 'SOP-006', title: 'Damage' } }, { content: { text: 'Hold pallet' }, location: { type: 'S3', s3Location: { uri: 's3://secret/SOP-006-file.md' } }, metadata: { sop_id: 'SOP-006', title: 'Damage' } }] }] as any);
  expect(citations).toEqual([{ sopId: 'SOP-006', title: 'Damage', sourceUri: 'SOP-006', excerpt: 'Hold pallet' }]);
  expect(JSON.stringify(citations)).not.toContain('secret');
  expect(ABSTENTION).toContain("couldn't verify");
});
