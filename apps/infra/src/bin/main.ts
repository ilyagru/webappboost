#!/usr/bin/env node
import 'source-map-support/register'
import * as cdk from 'aws-cdk-lib'
import { AwsSolutionsChecks } from 'cdk-nag'
import InfraStack from '../lib/infra-stack'

const app = new cdk.App()
// Rules and best practices for CDK apps
cdk.Aspects.of(app).add(new AwsSolutionsChecks({ verbose: true }))

new InfraStack(app, `nextcdkturborepo-Infra`, {
  /* If you don't specify 'env', this stack will be environment-agnostic.
   * Account/Region-dependent features and context lookups will not work,
   * but a single synthesized template can be deployed anywhere. */
  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
  env: {
    account: process.env.AWS_ACCOUNT_ID,
    region: process.env.AWS_REGION
  }
})

app.synth()
