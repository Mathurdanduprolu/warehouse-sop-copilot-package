# Warehouse SOP Copilot — Codex Handoff Package

## Contents

- `PROMPT_FOR_CODEX.md` — the complete implementation, AWS SSO deployment, testing, documentation, and teardown prompt.
- `README_TARGET.md` — a public GitHub README baseline that Codex must reconcile with the implemented repository.
- `docs/SOP_INDEX.md` — the 24-document catalog.
- `docs/sops/` — 24 complete synthetic SOPs with consistent YAML metadata for the Bedrock ingestion pipeline.

## How to use

1. Create or open an empty local repository named `warehouse-sop-copilot`.
2. Copy `docs/` and `README_TARGET.md` from this package into the repository root.
3. Open that repository in OpenAI Codex.
4. Paste the content below the divider in `PROMPT_FOR_CODEX.md`.
5. Let Codex implement and pass local tests. At the deployment checkpoint, verify the AWS account, role, SSO profile, region, stack, and selected Bedrock models shown by Codex.
6. Complete the browser-based AWS SSO login when prompted and explicitly confirm deployment.
7. Keep the deployed stack for the demo. Use the generated `scripts/teardown.sh` later; do not manually delete individual resources first.

## Suggested first command in the repository

If your SSO profile already exists:

```bash
aws sso login --profile YOUR_PROFILE
aws sts get-caller-identity --profile YOUR_PROFILE
```

If it does not exist:

```bash
aws configure sso --profile YOUR_PROFILE
```

Do not paste AWS credentials into Codex or add them to `.env`.

## Expected Codex checkpoint

Codex should stop immediately before its first paid AWS resource creation and show:

- AWS account and assumed SSO role.
- Region and stack name.
- Embedding and generation model IDs/ARNs.
- Resource types and security-sensitive IAM changes.
- Expected billable service categories.

After confirmation, the master prompt instructs Codex to deploy, ingest all 24 SOPs, create the Cognito demo user, run live smoke tests, and report the application URL and exact teardown command.

## Safety and confidentiality

The SOP corpus is manufactured for the fictional Northstar Components Distribution Center. It contains no Rivian or other employer-specific processes. Keep future additions synthetic or use only information you have the right to publish.

