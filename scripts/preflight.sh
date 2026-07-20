#!/bin/sh
set -Eeuo pipefail
trap 'printf "Preflight failed at line %s\n" "$LINENO" >&2' ERR
PROFILE="${AWS_PROFILE:-}"; REGION="${AWS_REGION:-us-east-1}"; STACK_NAME="${STACK_NAME:-WarehouseSopCopilotStack}"
while [ "$#" -gt 0 ]; do case "$1" in --profile) PROFILE=$2; shift 2;; --region) REGION=$2; shift 2;; --stack-name) STACK_NAME=$2; shift 2;; *) printf 'Unknown option: %s\n' "$1" >&2; exit 2;; esac; done
[ -n "$PROFILE" ] || { printf '%s\n' '--profile is required (use an AWS IAM Identity Center profile).' >&2; exit 2; }
for tool in aws node npm jq; do command -v "$tool" >/dev/null 2>&1 || { printf 'Missing required command: %s\n' "$tool" >&2; exit 1; }; done
aws --version 2>&1 | grep -q 'aws-cli/2' || { printf '%s\n' 'AWS CLI v2 is required.' >&2; exit 1; }
node -e 'if(Number(process.versions.node.split(".")[0])<20)process.exit(1)' || { printf '%s\n' 'Node.js 20+ is required.' >&2; exit 1; }
if ! IDENTITY=$(aws sts get-caller-identity --profile "$PROFILE" --region "$REGION" --output json 2>/dev/null); then aws sso login --profile "$PROFILE"; IDENTITY=$(aws sts get-caller-identity --profile "$PROFILE" --region "$REGION" --output json); fi
ACCOUNT=$(printf '%s' "$IDENTITY" | jq -r .Account); ROLE=$(printf '%s' "$IDENTITY" | jq -r .Arn)
aws bedrock-agent list-knowledge-bases --max-results 1 --profile "$PROFILE" --region "$REGION" >/dev/null || { printf 'Bedrock Knowledge Bases is unavailable or not permitted in %s.\n' "$REGION" >&2; exit 1; }
aws s3vectors list-vector-buckets --max-results 1 --profile "$PROFILE" --region "$REGION" >/dev/null || { printf 'S3 Vectors is unavailable or not permitted in %s.\n' "$REGION" >&2; exit 1; }
MODELS=$(aws bedrock list-foundation-models --by-provider Amazon --profile "$PROFILE" --region "$REGION" --output json)
printf '%s' "$MODELS" | jq -e '.modelSummaries[] | select(.modelId=="amazon.titan-embed-text-v2:0" and .modelLifecycle.status=="ACTIVE" and (.outputModalities|index("EMBEDDING")))' >/dev/null || { printf '%s\n' 'Active Titan Text Embeddings V2 was not discovered; pass a supported override only after updating dimensions.' >&2; exit 1; }
if [ -n "${BEDROCK_GENERATION_MODEL_ARN:-}" ]; then MODEL_ARN=$BEDROCK_GENERATION_MODEL_ARN; else
  PROFILES=$(aws bedrock list-inference-profiles --type-equals SYSTEM_DEFINED --profile "$PROFILE" --region "$REGION" --output json)
  MODEL_ARN=$(printf '%s' "$PROFILES" | jq -r '[.inferenceProfileSummaries[] | select(.status=="ACTIVE" and (.inferenceProfileId=="us.amazon.nova-2-lite-v1:0" or .inferenceProfileId=="global.amazon.nova-2-lite-v1:0"))] | sort_by(if .inferenceProfileId=="us.amazon.nova-2-lite-v1:0" then 0 else 1 end) | .[0].inferenceProfileArn // empty')
  [ -n "$MODEL_ARN" ] || MODEL_ARN=$(printf '%s' "$MODELS" | jq -r '[.modelSummaries[] | select(.modelLifecycle.status=="ACTIVE" and (.outputModalities|index("TEXT")) and .modelId=="amazon.nova-lite-v1:0")] | .[0].modelArn // empty')
fi
[ -n "$MODEL_ARN" ] || { printf '%s\n' 'No compatible active Nova Lite-class inference profile or model was discovered. Set BEDROCK_GENERATION_MODEL_ARN.' >&2; exit 1; }
printf '\nAWS deployment checkpoint\nAccount: %s\nRole: %s\nRegion: %s\nStack: %s\nEmbedding: %s\nGeneration: %s\n\n' "$ACCOUNT" "$ROLE" "$REGION" "$STACK_NAME" 'amazon.titan-embed-text-v2:0 (1024 float32)' "$MODEL_ARN"
printf '%s\n' 'Resources: private S3 buckets, S3 Vectors, Bedrock Knowledge Base, Cognito, Lambda, HTTP API, CloudFront, IAM roles, and 7-day CloudWatch logs.' 'Billable categories: Bedrock inference/ingestion, S3 Vectors, S3, Lambda, API Gateway, CloudFront, Cognito usage, and CloudWatch.'
printf '%s\n' "$MODEL_ARN"
