import * as cdk from 'aws-cdk-lib';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';

export class McpDiceStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ---- MCP SERVER ----

    // Create a function that validates that the token in the Authorization header is correct
    const authorizerFn = new NodejsFunction(this, 'McpAuthorizer', {
      entry: 'lambda/authorizer/authorizer.ts',
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_24_X,
      architecture: lambda.Architecture.ARM_64,
      bundling: {
        minify: true,
        sourceMap: true,
        externalModules: []
      },
      environment: {
        AUTH_TOKEN: process.env.MCP_AUTH_TOKEN || 'default-secret-token'
      }
    });

    // Creates a function that acts as the MCP server for the dice game
    const mcpServerFn = new NodejsFunction(this, 'McpDiceServer', {
      entry: 'lambda/mcp-server/mcp_dice_handler.ts',
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_24_X,
      architecture: lambda.Architecture.ARM_64,
      timeout: cdk.Duration.seconds(30),
      bundling: {
        minify: true,
        sourceMap: true,
        externalModules: []
      }
    });
    
    const authorizer = new apigateway.TokenAuthorizer(this, 'ApiAuthorizer', {
      handler: authorizerFn,
      identitySource: 'method.request.header.Authorization'
    });

    const api = new apigateway.RestApi(this, 'McpDiceApi', {
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization']
      }
    });

    api.root.addMethod('POST', new apigateway.LambdaIntegration(mcpServerFn), {
      authorizer
    });

    // --- AGENT and MCP CLIENT ----
    
    const diceAgentFn = new NodejsFunction(this, 'DiceAgent', {
      entry: 'lambda/dice-agent/dice_agent_handler.ts',
      handler: 'handler',
      runtime: lambda.Runtime.NODEJS_24_X,
      architecture: lambda.Architecture.ARM_64,
      timeout: cdk.Duration.seconds(60),
      bundling: {
        minify: true,
        sourceMap: true,
        externalModules: []
      },
      environment: {
        MCP_SERVER_URL: api.url,
        MCP_AUTH_TOKEN: process.env.MCP_AUTH_TOKEN || 'default-secret-token'
      }
    });


    diceAgentFn.addToRolePolicy(new iam.PolicyStatement({
      actions: ['bedrock:InvokeModel', 'bedrock:InvokeModelWithResponseStream'],
      resources: ['*']
    }));

     const agentApi = new apigateway.RestApi(this, 'DiceAgentApi', {
      restApiName: 'Dice Agent API'
    });

    agentApi.root.addMethod('POST', new apigateway.LambdaIntegration(diceAgentFn));

   
    // --- OUTPUTS ---
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'MCP Dice Server API URL'
    });

    new cdk.CfnOutput(this, 'AgentApiUrl', {
      value: agentApi.url,
      description: 'Dice Agent API URL'
    });
  }
}
