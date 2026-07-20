# Warehouse SOP Copilot

A citation-first warehouse operations assistant built with Amazon Bedrock Knowledge Bases. It answers operator and supervisor questions from 24 synthetic standard operating procedures covering inbound, inventory, quality, outbound, safety, and shift handover.

> **Synthetic demo:** Northstar Components Distribution Center (NCDC), its people, systems, limits, locations, and procedures are fictional. This repository is a portfolio demonstration and is not an approved operating or safety manual.

## What the demo proves

- Managed retrieval-augmented generation over a controlled SOP corpus.
- Grounded answers with source SOP citations and excerpts.
- Metadata-aware retrieval by process domain.
- Multi-turn questions with explicit conversation reset.
- Safe abstention when the SOP library does not support an answer.
- Authenticated, serverless AWS deployment with repeatable teardown.
- Retrieval and answer-quality evaluation instead of relying on a few screenshots.

## Example questions

- What should the receiver do when delivered quantity is less than the ASN?
- Can a damaged pallet be moved directly into available stock?
- What checks are required before confirming a putaway task?
- What happens when the pick face is empty but reserve stock exists?
- Who may break a trailer seal, and how is the seal recorded?
- How are inventory differences escalated before adjustment?
- Tell me tomorrow's weather. *(Expected: grounded abstention.)*

## Architecture

```mermaid
flowchart TD
    U["Authenticated user"] --> CF["CloudFront"]
    CF --> UI["Private S3 web app"]
    U --> C["Cognito"]
    CF --> A["HTTP API"]
    A --> L["Lambda"]
    L --> KB["Bedrock Knowledge Base"]
    KB --> D["S3 SOP documents"]
    KB --> V["S3 Vectors"]
    L --> O["CloudWatch"]
```

Request flow:

1. The browser authenticates with Cognito and sends an access token to the API.
2. API Gateway validates the JWT before invoking Lambda.
3. Lambda validates the question, session, and optional domain filter.
4. `RetrieveAndGenerate` retrieves relevant SOP chunks and generates a grounded answer.
5. Lambda normalizes and deduplicates citations before returning the response.
6. The UI shows the answer, supporting excerpts, response state, and latency.

## Why S3 Vectors

This first portfolio project prioritizes a small, infrequently queried document corpus and full-stack simplicity. S3 Vectors integrates with Bedrock Knowledge Bases without operating an OpenSearch collection. The tradeoff is that projects requiring advanced hybrid-search tuning, very high query rates, or OpenSearch-specific features may need a different vector store.

## Repository map

```text
infra/       AWS CDK infrastructure and assertions
backend/     Lambda chat API and citation normalization
frontend/    React/Vite authenticated chat interface
docs/sops/   24 synthetic warehouse SOPs
scripts/     Preflight, deploy, smoke test, user creation, teardown
evals/       Grounded, abstention, and adversarial evaluation cases
docs/        Architecture, security, cost, and demo guidance
```

## Prerequisites

- An AWS account with Amazon Bedrock Knowledge Bases and S3 Vectors available in the target region.
- AWS CLI v2 configured for IAM Identity Center.
- A permission set capable of provisioning the resources in the architecture. Use least privilege; do not create long-lived access keys.
- Node.js version specified by `.nvmrc`, npm, and `jq`.
- Access to compatible Bedrock embedding and generation models in the selected region.

Configure and authenticate:

```bash
aws configure sso --profile my-aws-profile
aws sso login --profile my-aws-profile
aws sts get-caller-identity --profile my-aws-profile
```

## Quick deploy

```bash
git clone <YOUR_REPOSITORY_URL>
cd warehouse-sop-copilot
./scripts/deploy.sh \
  --profile my-aws-profile \
  --region us-east-1 \
  --email you@example.com
```

The script runs preflight checks, tests, build, CDK deployment, document upload, Knowledge Base ingestion, frontend publication, demo-user setup, and smoke tests. It pauses before the first AWS mutation so the account, role, region, models, stack, and major resources can be confirmed.

## Configuration

Update this table after implementation so it exactly matches the supported script flags and environment variables.

| Setting | Default | Secret? | Purpose |
|---|---:|:---:|---|
| `AWS_PROFILE` / `--profile` | none | No | Named AWS SSO profile |
| `AWS_REGION` / `--region` | `us-east-1` | No | Deployment region |
| `STACK_NAME` / `--stack-name` | `WarehouseSopCopilotStack` | No | CloudFormation stack |
| `PROJECT_PREFIX` / `--prefix` | `warehouse-sop-copilot` | No | Resource namespace |
| `DEMO_EMAIL` / `--email` | none | Personal | Cognito demo user |
| `BEDROCK_GENERATION_MODEL_ARN` | auto-detected | No | Compatible generation model/inference profile |
| `BEDROCK_EMBEDDING_MODEL_ID` | Titan Text Embeddings V2 | No | Knowledge Base embeddings |

Never place SSO tokens, passwords, access keys, test JWTs, or generated runtime config in `.env` files committed to git.

## Development and verification

```bash
npm ci
npm run lint
npm test
npm run build
npm run synth
```

Run document validation:

```bash
node scripts/build-knowledge-base.mjs
```

Run deployed smoke tests:

```bash
./scripts/smoke-test.sh --profile my-aws-profile --region us-east-1
```

Run the evaluation suite without persisting a token:

```bash
read -rs TEST_ACCESS_TOKEN
export TEST_ACCESS_TOKEN
npm run eval -- --api-url "<API_URL>"
unset TEST_ACCESS_TOKEN
```

Record actual metrics here only after a live run:

| Metric | Result |
|---|---:|
| SOP ingestion | Not yet measured |
| Expected-SOP retrieval hit rate | Not yet measured |
| Citation coverage | Not yet measured |
| Abstention accuracy | Not yet measured |
| p50 / p95 latency | Not yet measured |

## API

`POST /chat` requires a valid Cognito access token.

```json
{
  "question": "What should I do when an inbound pallet is damaged?",
  "sessionId": null,
  "domain": "Inbound"
}
```

Representative response:

```json
{
  "answer": "Segregate the pallet and ...",
  "sessionId": "bedrock-session-id",
  "citations": [
    {
      "sopId": "SOP-006",
      "title": "Damaged or Short Shipment Handling",
      "sourceUri": "redacted-browser-safe-source",
      "excerpt": "Move the affected handling unit to the designated hold area ..."
    }
  ],
  "requestId": "correlation-id",
  "latencyMs": 1234,
  "abstained": false
}
```

Error responses use a stable code and correlation ID and never return raw exception stacks.

## Observability

The Lambda emits structured, privacy-conscious logs and metrics for request count, errors, latency, abstention, and citations. It does not log access tokens, full prompts, retrieved SOP chunks, or full model responses by default.

Use the stack outputs and documented log-group name to inspect the deployment:

```bash
aws cloudformation describe-stacks \
  --stack-name WarehouseSopCopilotStack \
  --profile my-aws-profile \
  --region us-east-1
```

Add exact CloudWatch Logs Insights queries after implementation.

## Security design

- Browser authentication uses Cognito; the browser client has no secret.
- `/chat` is protected by an API Gateway JWT authorizer.
- S3 buckets are private, encrypted, TLS-only, and accessed through scoped roles/OAC.
- Lambda permissions are limited to the configured Knowledge Base/model and logging actions.
- Inputs, filters, session IDs, response sizes, CORS, concurrency, and API rate are bounded.
- Retrieved text is treated as untrusted content to reduce prompt-injection risk.
- The application is read-only and cannot post goods movements, create warehouse tasks, or change inventory.

See `docs/security.md` for the threat model and residual risks.

## Cost controls

The main cost drivers are Bedrock embedding/inference, Knowledge Base ingestion/retrieval, S3 Vectors, S3 storage/requests, Lambda, API Gateway, CloudFront, Cognito usage, and CloudWatch logs. This repository does not publish a fixed dollar estimate because prices and usage vary by region and model.

Use AWS Billing/Cost Explorer and resource tags to monitor the project. The API is authenticated, throttled, and concurrency-limited. Tear the stack down when the demo is not needed. See `docs/cost.md` for details.

## Teardown

```bash
./scripts/teardown.sh \
  --profile my-aws-profile \
  --region us-east-1 \
  --stack-name WarehouseSopCopilotStack
```

The script shows the resolved account, role, region, stack, and project tag, then requires the stack name to be typed before deletion. It deletes only resources identified from this project's stack and does not remove the CDK bootstrap stack or local AWS SSO configuration.

For non-interactive teardown after reviewing the target:

```bash
./scripts/teardown.sh --profile my-aws-profile --region us-east-1 --yes
```

## Troubleshooting

- **SSO token expired:** rerun `aws sso login --profile <profile>`.
- **Model unavailable:** run preflight, choose a supported regional model/inference profile, and pass the documented override.
- **Ingestion failed:** inspect the ingestion-job failure reasons; validate sidecar metadata limits and embedding dimensions before retrying.
- **403 from `/chat`:** verify token type, user-pool/client IDs, issuer, audience, expiry, and CloudFront origin configuration.
- **CloudFront shows an old build:** wait for or inspect the invalidation created by the deploy script.
- **Stack deletion fails:** rerun the idempotent teardown script and review its orphan-resource report; never delete similarly named unrelated resources.

## Limitations

- Synthetic Markdown-only corpus; no OCR or multimodal document parsing.
- Read-only answers; no SAP/EWM or other execution integration.
- Personal-demo authentication and scale settings, not enterprise federation or multi-tenancy.
- Model output remains probabilistic; citations and abstention reduce but do not eliminate error.
- No custom domain, WAF, private API, enterprise SIEM, or formal safety validation.

## Roadmap

- Add offline retrieval/faithfulness evaluation reports to CI.
- Add controlled SOP version comparison and approval workflow.
- Add multilingual operator questions while preserving source-language citations.
- Integrate a read-only synthetic WMS event API for exception investigation.
- Promote the architecture to enterprise SSO, WAF, and environment separation.

## AWS references

- [Using S3 Vectors with Amazon Bedrock Knowledge Bases](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-bedrock-kb.html)
- [Query a Knowledge Base with RetrieveAndGenerate](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html)
- [Knowledge Base metadata and filtering](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-metadata.html)
- [Supported models and Regions for Bedrock Knowledge Bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html)
- [Configure AWS CLI authentication with IAM Identity Center](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html)

## License

MIT. See `LICENSE`.

## Disclaimer

All organizations, locations, identifiers, thresholds, and processes in this repository are fictional. Validate any real warehouse procedure with site leadership, EHS, quality, legal, and the governing WMS configuration before use.
