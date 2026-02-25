# Demo Strands Agent + MCP Server

_Infrastructure as code framework used_: AWS CDK

_AWS Services used_: AWS Lambda, API Gateway, Amazon Bedrock

_Agent AI Framework used_: Strands SDK
## Summary of the demo

In this demo you will see:

- How to create a simple agent with Strands
- How to use tools from Strands agents
- How to create a MCP server
- How to host an Agent using API Gateway + AWS Lambda
- How to host and secure an MCP Server using API Gateway and Lambda


Important: this application uses various AWS services and there are costs associated with these services after the Free Tier usage - please see the AWS Pricing page for details. You are responsible for any AWS costs incurred. No warranty is implied in this example.

## Requirements

- AWS CLI already configured with Administrator permission
- AWS CDK - v2
- NodeJS 24.x installed
- CDK bootstrapped in your account
- Docker installed and running

## Deploy this demo

Before deploying you need to start docker in your computer.

Then log in to ECR:
````
aws ecr-public get-login-password --region us-east-1 | docker login --username AWS --password-stdin public.ecr.aws
````

Deploy the project to the cloud:

```
cdk synth
cdk deploy
```

When asked about functions that may not have authorization defined, answer (y)es. The access to those functions will be open to anyone, so keep the app deployed only for the time you need this demo running.

To delete the app:

```
cdk destroy
```

## Testing

The project includes TypeScript tests for both the MCP server and the dice agent.

### Setup

1. Copy the environment variables template:
```bash
cd test
cp .env.example .env
```

2. Edit `.env` and add your API URLs from the CDK deployment outputs:
```
MCP_SERVER_URL=https://your-mcp-server-url.execute-api.us-east-1.amazonaws.com/prod/
AGENT_API_URL=https://your-agent-api-url.execute-api.us-east-1.amazonaws.com/prod/
AUTH_TOKEN=default-secret-token
```

### Running tests

```bash
cd test
npm install
npm test
```

Or run individual tests:

```bash
npm run test:mcp      # Test the MCP server endpoints
npm run test:agent    # Test the dice agent
```

## Links related to this code

- [Aprende más de agentes en este mini curso](https://desplegando.cloud/recursos/agentes-mini/?utm_source=github&utm_medium=code&utm_campaign=mini-agentes&utm_content=repo)

### AWS CDK useful commands

- `npm run build` compile typescript to js
- `npm run watch` watch for changes and compile
- `npm run test` perform the jest unit tests
- `cdk deploy` deploy this stack to your default AWS account/region
- `cdk diff` compare deployed stack with current state
- `cdk synth` emits the synthesized CloudFormation template