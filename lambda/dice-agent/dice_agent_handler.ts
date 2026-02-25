import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { diceAgentHandler } from './dice_agent.js';

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        const body = JSON.parse(event.body || '{}');
        const prompt = body.prompt;
        
        if (!prompt) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'Missing prompt parameter' })
            };
        }
        
        const response = await diceAgentHandler(prompt);
        
        return {
            statusCode: 200,
            body: JSON.stringify({ response })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' })
        };
    }
};