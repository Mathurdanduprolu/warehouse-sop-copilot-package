# Repository instructions

Use Node.js 20 or newer and the root npm workflow. Before handoff run `npm run lint`, `npm test`, `npm run build`, and `npm run synth`.

Never commit credentials, access tokens, AWS account IDs, emails, passwords, generated `config.json`, CDK outputs, or `.aws` files. Use AWS IAM Identity Center profiles only. Keep the SOP corpus synthetic and preserve its disclaimer. Do not log tokens, full questions, retrieved chunks, or model answers. Keep IAM permissions resource-scoped; document unavoidable wildcards.

The application is read-only. It must never claim to execute warehouse transactions. Changes to infrastructure must retain private encrypted S3, JWT authorization, bounded inputs, throttling, short log retention, reserved Lambda concurrency, and safe deletion behavior.

Definition of done: document validation, lint, typecheck, unit/UI/infrastructure tests, build, and synth pass; deployment additionally requires an explicit account/role/region checkpoint, successful ingestion of all 24 SOPs, live smoke tests, and recorded measured results.
