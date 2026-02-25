import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

interface MCPRequest {
  jsonrpc: string;
  method: string;
  id?: string | number;
  params?: {
    name?: string;
    [key: string]: any;
  };
}

interface MCPResponse {
  jsonrpc: string;
  id?: string | number;
  result?: any;
  error?: {
    code: number;
    message: string;
  };
}

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  try {
    const body: MCPRequest = JSON.parse(event.body || '{}');
    const { method, id } = body;
    
    if (method === 'initialize') {
      return {
        statusCode: 200,
        body: JSON.stringify({
          jsonrpc: '2.0',
          id,
          result: {
            protocolVersion: '2024-11-05',
            capabilities: { tools: {} },
            serverInfo: { name: 'dice-mcp-server', version: '1.0.0' }
          }
        } as MCPResponse)
      };
    }
    
    if (method === 'notifications/initialized') {
      return { statusCode: 200, body: JSON.stringify({}) };
    }
    
    if (method === 'tools/list') {
      return {
        statusCode: 200,
        body: JSON.stringify({
          jsonrpc: '2.0',
          id,
          result: {
            tools: [
              {
                name: 'roll_d6',
                description: 'Roll a 6-sided dice',
                inputSchema: { type: 'object', properties: {} }
              },
              {
                name: 'roll_d20',
                description: 'Roll a 20-sided dice',
                inputSchema: { type: 'object', properties: {} }
              }
            ]
          }
        } as MCPResponse)
      };
    }
    
    if (method === 'tools/call') {
      const toolName = body.params?.name;
      let result: number;
      
      if (toolName === 'roll_d6') {
        result = Math.floor(Math.random() * 6) + 1;
        return {
          statusCode: 200,
          body: JSON.stringify({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: `Rolled a 6-sided dice: ${result}` }]
            }
          } as MCPResponse)
        };
      }
      
      if (toolName === 'roll_d20') {
        result = Math.floor(Math.random() * 20) + 1;
        return {
          statusCode: 200,
          body: JSON.stringify({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: `Rolled a 20-sided dice: ${result}` }]
            }
          } as MCPResponse)
        };
      }
      
      return {
        statusCode: 400,
        body: JSON.stringify({ 
          jsonrpc: '2.0', 
          id, 
          error: { code: -32602, message: 'Unknown tool' } 
        } as MCPResponse)
      };
    }
    
    return {
      statusCode: 400,
      body: JSON.stringify({ 
        jsonrpc: '2.0', 
        id, 
        error: { code: -32601, message: `Unknown method: ${method}` } 
      } as MCPResponse)
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        jsonrpc: '2.0', 
        error: { code: -32603, message: errorMessage } 
      } as MCPResponse)
    };
  }
};
