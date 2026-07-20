#!/bin/sh
set -Eeuo pipefail
PROFILE=''; REGION='us-east-1'; USER_POOL_ID=''; EMAIL=''
while [ "$#" -gt 0 ]; do case "$1" in --profile) PROFILE=$2; shift 2;; --region) REGION=$2; shift 2;; --user-pool-id) USER_POOL_ID=$2; shift 2;; --email) EMAIL=$2; shift 2;; *) printf 'Unknown option: %s\n' "$1" >&2; exit 2;; esac; done
[ -n "$PROFILE" ] && [ -n "$USER_POOL_ID" ] && [ -n "$EMAIL" ] || { printf '%s\n' 'Required: --profile --user-pool-id --email' >&2; exit 2; }
if aws cognito-idp admin-get-user --user-pool-id "$USER_POOL_ID" --username "$EMAIL" --profile "$PROFILE" --region "$REGION" >/dev/null 2>&1; then printf 'Demo user already exists: %s\n' "$EMAIL"; else aws cognito-idp admin-create-user --user-pool-id "$USER_POOL_ID" --username "$EMAIL" --user-attributes Name=email,Value="$EMAIL" Name=email_verified,Value=true --desired-delivery-mediums EMAIL --profile "$PROFILE" --region "$REGION" >/dev/null; printf 'Cognito sent a temporary password to %s.\n' "$EMAIL"; fi
