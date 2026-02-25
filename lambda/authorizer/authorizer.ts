import { APIGatewayTokenAuthorizerEvent, APIGatewayAuthorizerResult } from 'aws-lambda';

export const handler = async (
  event: APIGatewayTokenAuthorizerEvent
): Promise<APIGatewayAuthorizerResult> => {
  const token = event.authorizationToken;
  const expectedToken = process.env.AUTH_TOKEN || 'default-secret-token';
  
  const effect = token === `Bearer ${expectedToken}` ? 'Allow' : 'Deny';
  
  return {
    principalId: 'user',
    policyDocument: {
      Version: '2012-10-17',
      Statement: [{
        Action: 'execute-api:Invoke',
        Effect: effect,
        Resource: event.methodArn
      }]
    }
  };
};
