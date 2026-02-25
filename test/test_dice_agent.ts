import 'dotenv/config';

const AGENT_API_URL = process.env.AGENT_API_URL || '';

if (!AGENT_API_URL) {
  console.error('Error: AGENT_API_URL not set in .env file');
  process.exit(1);
}

interface AgentResponse {
  [key: string]: any;
}

async function testAgent(prompt: string): Promise<void> {
  console.log(`🎲 Testing: ${prompt}`);
  const response = await fetch(AGENT_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });
  console.log(`Status: ${response.status}`);
  const data = await response.json() as AgentResponse;
  console.log(`Response: ${JSON.stringify(data, null, 2)}\n`);
}

async function main(): Promise<void> {
  console.log('=== Dice Agent Test ===\n');
  await testAgent('Roll a 6-sided dice for me');
  await testAgent('I need to roll a d20');
  await testAgent('Roll both a d6 and a d20!');
}

main();

export {};
