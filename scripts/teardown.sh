#!/bin/sh
set -Eeuo pipefail
trap 'printf "Teardown failed at line %s\n" "$LINENO" >&2' ERR
PROFILE=''; REGION='us-east-1'; STACK_NAME='WarehouseSopCopilotStack'; YES=0
while [ "$#" -gt 0 ]; do case "$1" in --profile) PROFILE=$2; shift 2;; --region) REGION=$2; shift 2;; --stack-name) STACK_NAME=$2; shift 2;; --yes) YES=1; shift;; *) printf 'Unknown option: %s\n' "$1" >&2; exit 2;; esac; done
[ -n "$PROFILE" ] || { printf '%s\n' '--profile is required' >&2; exit 2; }; case "$STACK_NAME" in WarehouseSopCopilotStack|warehouse-sop-copilot*) :;; *) printf '%s\n' 'Refusing: stack name does not match this project.' >&2; exit 1;; esac
if ! STACK=$(aws cloudformation describe-stacks --stack-name "$STACK_NAME" --profile "$PROFILE" --region "$REGION" --output json 2>/dev/null); then printf '%s\n' 'Stack is already absent; nothing remains for this script to delete.'; exit 0; fi
IDENTITY=$(aws sts get-caller-identity --profile "$PROFILE" --region "$REGION" --output json); ARN=$(printf '%s' "$STACK" | jq -r '.Stacks[0].StackId'); TAG=$(aws cloudformation describe-stacks --stack-name "$STACK_NAME" --profile "$PROFILE" --region "$REGION" --query 'Stacks[0].Tags[?Key==`Project`].Value|[0]' --output text)
[ "$TAG" = 'warehouse-sop-copilot' ] || { printf '%s\n' 'Refusing: expected Project tag is absent.' >&2; exit 1; }; printf 'Account: %s\nRole: %s\nRegion: %s\nStack: %s\nProject tag: %s\n' "$(printf '%s' "$IDENTITY"|jq -r .Account)" "$(printf '%s' "$IDENTITY"|jq -r .Arn)" "$REGION" "$STACK_NAME" "$TAG"
if [ "$YES" -ne 1 ]; then printf 'Type the stack name to delete it: '; read -r CONFIRM; [ "$CONFIRM" = "$STACK_NAME" ] || { printf '%s\n' 'Teardown cancelled.'; exit 1; }; fi
OUTPUTS=$(printf '%s' "$STACK" | jq '.Stacks[0].Outputs'); out(){ printf '%s' "$OUTPUTS"|jq -r --arg k "$1" '.[]|select(.OutputKey==$k)|.OutputValue'; }; SOP_BUCKET=$(out SopBucketName); UI_BUCKET=$(out FrontendBucketName)
for BUCKET in "$SOP_BUCKET" "$UI_BUCKET"; do [ -n "$BUCKET" ] && [ "$BUCKET" != null ] && aws s3 rm "s3://$BUCKET" --recursive --profile "$PROFILE" --region "$REGION" || true; done
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd); cd "$ROOT"; AWS_PROFILE="$PROFILE" AWS_REGION="$REGION" STACK_NAME="$STACK_NAME" npx cdk destroy "$STACK_NAME" --app 'node infra/dist/bin/app.js' --profile "$PROFILE" --force
aws cloudformation wait stack-delete-complete --stack-name "$STACK_NAME" --profile "$PROFILE" --region "$REGION" 2>/dev/null || true; rm -f frontend/public/config.json dist/stack-outputs.json; printf 'Deleted stack %s (%s). Source and SOP files were preserved.\n' "$STACK_NAME" "$ARN"
