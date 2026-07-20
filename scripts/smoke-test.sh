#!/bin/sh
set -Eeuo pipefail
API_URL=''; TOKEN="${TEST_ACCESS_TOKEN:-}"
while [ "$#" -gt 0 ]; do case "$1" in --api-url) API_URL=$2; shift 2;; --token) TOKEN=$2; shift 2;; *) shift;; esac; done
[ -n "$API_URL" ] || { printf '%s\n' '--api-url is required' >&2; exit 2; }; curl -fsS "$API_URL/health" | jq -e '.status=="ok"' >/dev/null
if [ -z "$TOKEN" ]; then printf '%s\n' 'Health passed. Set TEST_ACCESS_TOKEN to run authenticated chat smoke tests.'; exit 0; fi
for QUESTION in 'What should happen to a damaged inbound pallet?' 'What checks precede putaway confirmation?' 'What if a pick face is empty?' 'How is a trailer loading check completed?' 'How are inventory differences escalated?' 'What quality hold steps apply?'; do RESPONSE=$(curl -fsS -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d "$(jq -nc --arg q "$QUESTION" '{question:$q,domain:"All"}')" "$API_URL/chat"); printf '%s' "$RESPONSE" | jq -e '((.answer|length)>0) and ((.citations|length)>0)' >/dev/null; done
OUT=$(curl -fsS -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d '{"question":"What is tomorrow weather?","domain":"All"}' "$API_URL/chat"); printf '%s' "$OUT" | jq -e '.abstained==true' >/dev/null; printf '%s\n' 'Smoke tests passed.'
