#!/bin/sh
set -Eeuo pipefail
trap 'printf "Deployment failed at line %s\n" "$LINENO" >&2' ERR
PROFILE=''; REGION='us-east-1'; EMAIL=''; STACK_NAME='WarehouseSopCopilotStack'; PREFIX='warehouse-sop-copilot'; YES=0
while [ "$#" -gt 0 ]; do case "$1" in --profile) PROFILE=$2; shift 2;; --region) REGION=$2; shift 2;; --email) EMAIL=$2; shift 2;; --stack-name) STACK_NAME=$2; shift 2;; --prefix) PREFIX=$2; shift 2;; --generation-model-arn) BEDROCK_GENERATION_MODEL_ARN=$2; export BEDROCK_GENERATION_MODEL_ARN; shift 2;; --yes) YES=1; shift;; *) printf 'Unknown option: %s\n' "$1" >&2; exit 2;; esac; done
[ -n "$PROFILE" ] && [ -n "$EMAIL" ] || { printf '%s\n' 'Required: --profile PROFILE --region REGION --email EMAIL' >&2; exit 2; }
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd); cd "$ROOT"
PREFLIGHT=$(./scripts/preflight.sh --profile "$PROFILE" --region "$REGION" --stack-name "$STACK_NAME"); printf '%s\n' "$PREFLIGHT"; MODEL_ARN=$(printf '%s\n' "$PREFLIGHT" | tail -n 1)
if [ "$YES" -ne 1 ]; then printf '\nThis creates paid AWS resources. Type the stack name to approve: '; read -r CONFIRM; [ "$CONFIRM" = "$STACK_NAME" ] || { printf '%s\n' 'Deployment cancelled.'; exit 1; }; fi
npm ci; npm run lint; npm test; npm run build; npm run synth; npm run audit:prod
export AWS_PROFILE="$PROFILE" AWS_REGION="$REGION" CDK_DEFAULT_REGION="$REGION" PROJECT_PREFIX="$PREFIX" STACK_NAME="$STACK_NAME" BEDROCK_GENERATION_MODEL_ARN="$MODEL_ARN"
if ! aws cloudformation describe-stacks --stack-name CDKToolkit --profile "$PROFILE" --region "$REGION" >/dev/null 2>&1; then npx cdk bootstrap "aws://$(aws sts get-caller-identity --profile "$PROFILE" --query Account --output text)/$REGION" --profile "$PROFILE"; fi
npx cdk deploy "$STACK_NAME" --app 'node infra/dist/bin/app.js' --profile "$PROFILE" --outputs-file dist/stack-outputs.json --require-approval never
OUTPUTS=$(aws cloudformation describe-stacks --stack-name "$STACK_NAME" --profile "$PROFILE" --region "$REGION" --query 'Stacks[0].Outputs' --output json)
out(){ printf '%s' "$OUTPUTS" | jq -r --arg k "$1" '.[]|select(.OutputKey==$k)|.OutputValue'; }
SOP_BUCKET=$(out SopBucketName); KB_ID=$(out KnowledgeBaseId); DS_ID=$(out DataSourceId); UI_BUCKET=$(out FrontendBucketName); DIST_ID=$(out DistributionId); DOMAIN=$(out DistributionDomainName); API_URL=$(out ApiUrl); POOL_ID=$(out UserPoolId); CLIENT_ID=$(out UserPoolClientId)
aws s3 sync dist/knowledge-base/ "s3://$SOP_BUCKET/knowledge-base/" --exclude 'catalog.json' --delete --profile "$PROFILE" --region "$REGION"
JOB_ID=$(aws bedrock-agent start-ingestion-job --knowledge-base-id "$KB_ID" --data-source-id "$DS_ID" --profile "$PROFILE" --region "$REGION" --query ingestionJob.ingestionJobId --output text); ATTEMPT=0
while [ "$ATTEMPT" -lt 90 ]; do JOB=$(aws bedrock-agent get-ingestion-job --knowledge-base-id "$KB_ID" --data-source-id "$DS_ID" --ingestion-job-id "$JOB_ID" --profile "$PROFILE" --region "$REGION" --output json); STATUS=$(printf '%s' "$JOB" | jq -r .ingestionJob.status); case "$STATUS" in COMPLETE) break;; FAILED|STOPPED) printf '%s\n' "$JOB" | jq . >&2; exit 1;; esac; ATTEMPT=$((ATTEMPT+1)); sleep 10; done
[ "$STATUS" = COMPLETE ] || { printf '%s\n' 'Ingestion timed out.' >&2; exit 1; }; printf '%s\n' "$JOB" | jq '.ingestionJob.statistics'
mkdir -p frontend/public; umask 077; jq -n --arg api "$API_URL" --arg region "$REGION" --arg pool "$POOL_ID" --arg client "$CLIENT_ID" '{apiUrl:$api,region:$region,userPoolId:$pool,userPoolClientId:$client}' > frontend/public/config.json
npm run build -w frontend; aws s3 sync frontend/dist/ "s3://$UI_BUCKET/" --delete --profile "$PROFILE" --region "$REGION"; aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths '/*' --profile "$PROFILE" >/dev/null
./scripts/create-demo-user.sh --profile "$PROFILE" --region "$REGION" --user-pool-id "$POOL_ID" --email "$EMAIL"; ./scripts/smoke-test.sh --api-url "$API_URL"
printf '\nDeployment complete\nApplication: https://%s\nStack: %s\nRegion: %s\nKnowledge base: %s\nIngestion: %s\nTeardown: ./scripts/teardown.sh --profile %s --region %s --stack-name %s\n' "$DOMAIN" "$STACK_NAME" "$REGION" "$KB_ID" "$STATUS" "$PROFILE" "$REGION" "$STACK_NAME"
