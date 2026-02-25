import { Agent, McpClient } from '@strands-agents/sdk';
import { BedrockModel } from '@strands-agents/sdk/bedrock';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const DICE_SYSTEM_PROMPT = `You are a dice roller agent. You can roll various types of dice.
When a user asks you to roll dice, you should use the appropriate tool from your toolkit to do it.
Sometimes the user might ask you to roll multiple dice or different types of dice.
You should always respond with the result of the dice rolls.
If the user asks you to roll dice without specifying the type, assume they mean a standard six.`;

const bedrockModel = new BedrockModel({
    modelId: "us.amazon.nova-micro-v1:0",
    region: 'us-east-1'
});

export const diceAgentHandler = async (prompt: string): Promise<string> => {
    const transport = new StreamableHTTPClientTransport(
        new URL(process.env.MCP_SERVER_URL!),
        {
            requestInit: {
                headers: { "Authorization": `Bearer ${process.env.MCP_AUTH_TOKEN}` }
            }
        }
    );
    
    const diceMcpClient = new McpClient({ transport });
    const tools = await diceMcpClient.listTools();
    
    const agent = new Agent({
        model: bedrockModel,
        systemPrompt: DICE_SYSTEM_PROMPT,
        tools
    });
    
    const response = await agent.invoke(prompt);
    
    return String(response);
};