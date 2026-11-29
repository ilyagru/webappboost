import * as cdk from 'aws-cdk-lib'
import { Construct } from 'constructs'
// import * as s3 from 'aws-cdk-lib/aws-s3'
// import * as sqs from 'aws-cdk-lib/aws-sqs'

class InfraStack extends cdk.Stack {
  // eslint-disable-next-line no-useless-constructor
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props)

    // The code that defines your stack goes here

    // Example bucket
    // new s3.Bucket(this, 'TEST_BUCKET', {
    //   removalPolicy: cdk.RemovalPolicy.DESTROY,
    //   autoDeleteObjects: true,
    //   versioned: true
    // })

    // Example resource
    // const queue = new sqs.Queue(this, 'InfraQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // })
  }
}

export default InfraStack
