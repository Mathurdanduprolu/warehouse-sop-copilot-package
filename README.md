# Warehouse SOP Copilot

A citation-first, authenticated warehouse operations assistant over 24 synthetic Northstar Components Distribution Center (NCDC) SOPs. It demonstrates production-minded RAG with Amazon Bedrock Knowledge Bases, S3 Vectors, Cognito, Lambda, API Gateway, private S3, and CloudFront.

> Synthetic demo: NCDC and every procedure, threshold, role, location, and system in this repository are fictional. This is not an approved operating or safety manual.

## Architecture and request flow

```mermaid
flowchart TD
U[Authenticated user] --> C[Cognito]
U --> CF[CloudFront web app]
CF --> UI[Private S3 frontend]
U --> API[HTTP API + JWT authorizer]
API --> L[TypeScript Lambda]
L --> KB[Bedrock Knowledge Base]
KB --> S3[Private S3 SOP corpus]
KB --> V[S3 Vectors]
L --> CW[CloudWatch logs and X-Ray]
```

The browser sends a Cognito access token. API Gateway validates it, Lambda validates the bounded question/session/domain, and `RetrieveAndGenerate` returns a grounded answer. Lambda normalizes citations, redacts bucket details, and returns a stable response. S3 Vectors suits this small, infrequently queried corpus without an always-on OpenSearch collection; it is semantic-only and offers less search tuning than OpenSearch.

## Capabilities

- Sign-in and first-password-change UX, multi-turn sessions, and explicit reset.
- Domain-filtered retrieval for Inbound, Inventory, Outbound, Quality, and Safety.
- Citation excerpts, grounded/abstained state, latency, and warehouse-focused responsive UI.
- Private encrypted storage, scoped roles, API throttling, bounded Lambda execution, 7-day logs, and safe teardown.
- 24-document validation and metadata generation, 62 live evaluation cases, unit/UI/infrastructure tests.

Screenshots: add measured deployment screenshots here after deployment.

## Prerequisites and deploy

Node.js 20+, AWS CLI v2, npm, jq, and an AWS IAM Identity Center profile are required. The target region must support Bedrock Knowledge Bases, S3 Vectors, Titan Text Embeddings V2, and a generation model compatible with `RetrieveAndGenerate`.

```bash
aws configure sso --profile my-sso-profile
aws sso login --profile my-sso-profile
./scripts/deploy.sh --profile my-sso-profile --region us-east-1 --email you@example.com
```

The script runs preflight, displays account/role/region/models/resources and pauses before AWS mutation, then installs, validates, tests, synthesizes, deploys, ingests, publishes, creates the demo user, and runs health checks. `--yes` skips only the typed checkpoint and should be used only after reviewing the target. Override generation with `--generation-model-arn ARN` or `BEDROCK_GENERATION_MODEL_ARN`.

| Setting | Default | Secret? | Purpose |
|---|---|:---:|---|
| `--profile` | required | No | Named SSO profile |
| `--region` | `us-east-1` | No | AWS region |
| `--stack-name` | `WarehouseSopCopilotStack` | No | Stack target |
| `--prefix` | `warehouse-sop-copilot` | No | Resource namespace |
| `--email` | required | Personal | Demo Cognito user |
| `BEDROCK_GENERATION_MODEL_ARN` | discovered | No | Generation model/profile |
| `BEDROCK_EMBEDDING_MODEL_ID` | Titan V2 | No | 1024-dimension embeddings |
| `TEST_ACCESS_TOKEN` | none | Yes | In-memory smoke/eval authentication |

## Development, tests, and evaluation

```bash
npm ci
npm run lint
npm test
npm run build
npm run synth
node scripts/build-knowledge-base.mjs
TEST_ACCESS_TOKEN='temporary-token' npm run eval -- --api-url 'https://api.example'
```

Live us-east-1 results from 2026-07-19: 24/24 documents indexed with zero failures. The 62-case evaluation measured 100% answer success, 96.8% expected-SOP hit rate, 96.8% citation coverage, 93.5% abstention accuracy, 0% service errors, 3.46 s p50 latency, and 4.74 s p95 latency.

Example questions: “What happens to a damaged inbound pallet?”, “What checks precede putaway confirmation?”, “What if a pick face is empty?”, “How are inventory differences escalated?”, and “What is tomorrow’s weather?” (expected abstention).

## API contract

`POST /chat` accepts `{"question":"...","sessionId":"optional","domain":"Inbound"}` and returns `answer`, `sessionId`, citation objects (`sopId`, `title`, safe `sourceUri`, `excerpt`), `requestId`, `latencyMs`, and `abstained`. Errors contain a stable code and request ID without raw stacks. `/health` is public and reveals only `{"status":"ok"}`.

## Operations, security, and cost

Structured logs include correlation ID, latency, error type, abstention, and citation count—never tokens, full questions, retrieved chunks, or responses. Find the log group and outputs with:

```bash
aws cloudformation describe-stacks --stack-name WarehouseSopCopilotStack --profile my-sso-profile --region us-east-1
```

Monitor by the `Project=warehouse-sop-copilot` tag in Cost Explorer. Billable categories are Bedrock inference/ingestion, S3 Vectors, S3, Lambda, API Gateway, CloudFront, Cognito usage, CloudWatch, and X-Ray. API throttling is active; reserved Lambda concurrency requires raising this account's regional concurrency quota above 10. See [security](docs/security.md), [cost](docs/cost.md), and [architecture](docs/architecture.md).

## Teardown

```bash
./scripts/teardown.sh --profile my-sso-profile --region us-east-1 --stack-name WarehouseSopCopilotStack
```

The script verifies account, role, region, stack name, and project tag; empties only output-identified buckets; requires the stack name; and preserves source, SOPs, SSO config, and CDK bootstrap resources.

Limitations: synthetic Markdown only, no OCR, read-only (no WMS/SAP execution), personal-demo authentication/scale, semantic-only retrieval, no WAF/custom domain/multi-tenancy, and probabilistic generation. Roadmap: CI evaluation reports, SOP version workflows, multilingual queries, a synthetic read-only WMS API, enterprise federation, WAF, and environment separation.

MIT licensed. See [LICENSE](LICENSE).
