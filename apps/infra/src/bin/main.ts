#!/usr/bin/env node
import 'source-map-support/register'
import * as cdk from 'aws-cdk-lib'
import { AwsSolutionsChecks } from 'cdk-nag'
import InfraStack from '../lib/infra-stack'

const app = new cdk.App()
// Rules and best practices for CDK apps
cdk.Aspects.of(app).add(new AwsSolutionsChecks({ verbose: true }))

// For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html
const deployableEnv: cdk.Environment = {
  account: process.env.CDK_DEPLOY_ACCOUNT || process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEPLOY_REGION || process.env.CDK_DEFAULT_REGION
}

// Dev stage
new InfraStack(app, `${process.env.APP_NAME}-dev`, {
  env: deployableEnv
  // dev-specific configuration
})
// Staging stage
new InfraStack(app, `${process.env.APP_NAME}-staging`, {
  env: deployableEnv
  // staging-specific configuration
})
// Production stage
new InfraStack(app, `${process.env.APP_NAME}-production`, {
  env: deployableEnv
  // production-specific configuration
})
