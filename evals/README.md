# Live evaluations

Set an access token only in the process environment and run `npm run eval -- --api-url "<API_URL>"`. The runner never persists the token. It reports answer success, citation coverage, expected-SOP retrieval hit rate, abstention accuracy, errors, and p50/p95 latency. Model-dependent results are intentionally not committed until measured against a deployment.
