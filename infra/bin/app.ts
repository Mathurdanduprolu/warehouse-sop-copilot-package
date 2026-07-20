#!/usr/bin/env node
import 'source-map-support/register.js'; import { App } from 'aws-cdk-lib'; import { WarehouseSopCopilotStack } from '../lib/warehouse-sop-copilot-stack.js';
const app = new App();
new WarehouseSopCopilotStack(app, app.node.tryGetContext('stackName') ?? process.env.STACK_NAME ?? 'WarehouseSopCopilotStack', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION ?? process.env.AWS_REGION ?? 'us-east-1' },
  projectPrefix: app.node.tryGetContext('prefix') ?? process.env.PROJECT_PREFIX ?? 'warehouse-sop-copilot',
  generationModelArn: app.node.tryGetContext('generationModelArn') ?? process.env.BEDROCK_GENERATION_MODEL_ARN,
  embeddingModelId: app.node.tryGetContext('embeddingModelId') ?? process.env.BEDROCK_EMBEDDING_MODEL_ID ?? 'amazon.titan-embed-text-v2:0',
});
