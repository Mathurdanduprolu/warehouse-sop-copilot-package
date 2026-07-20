# Security and threat model

- **Public API abuse:** `/chat` requires Cognito JWT validation, throttling, bounded payloads, and reserved concurrency. Residual risk: valid-user abuse; production should add WAF, budgets, alarms, and stronger identity governance.
- **Token leakage:** tokens remain in browser memory/process environment and are never logged or written by scripts. TLS is enforced. XSS remains a residual browser risk; apply dependency and CSP review before production.
- **Prompt injection and malicious documents:** retrieved text is explicitly untrusted and cannot override the grounding prompt. Only controlled synthetic documents are ingested. A production publishing workflow needs malware scanning and approval.
- **Data exfiltration:** citations expose SOP IDs/titles/excerpts, not bucket/account details. The API cannot list arbitrary S3 objects and never returns raw exceptions.
- **Overbroad IAM:** SOP read, vector operations, model invocation, and retrieval are scoped to created resources/models. CloudFormation deployment permissions remain a responsibility of the SSO permission set.
- **Logging exposure:** logs contain request IDs and aggregate metrics, not tokens, prompts, chunks, or answers, and expire after seven days.
- **Hallucination:** low temperature, citation-preserving Bedrock generation, and deterministic abstention whenever no normalized source reference is returned reduce but do not eliminate model error. Users must follow approved local procedures.
- **Teardown safety:** stack-name and project-tag checks plus output-resolved buckets prevent wildcard deletion. `--yes` is explicit and does not broaden target scope.

This is a personal demo, not production: there is no enterprise federation, tenant isolation, WAF, SIEM integration, content-approval pipeline, or formal safety validation.
