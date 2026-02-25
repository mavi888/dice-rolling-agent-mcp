import 'dotenv/config';

const API_URL = process.env.MCP_SERVER_URL || '';
const AUTH_TOKEN = process.env.AUTH_TOKEN || 'default-secret-token';

if (!API_URL) {
  console.error('Error: MCP_SERVER_URL not set in .env file');
  process.exit(1);
}

const headers = {
  'Authorization': `Bearer ${AUTH_TOKEN}`,
  'Content-Type': 'application/json'
};

interface MCPResponse {
  [key: string]: any;
}

async function testListTools(): Promise<void> {
  console.log('🎲 Testing tools/list...');
  const response = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ method: 'tools/list' })
  });
  console.log(`Status: ${response.status}`);
  const data = await response.json() as MCPResponse;
  console.log(`Response: ${JSON.stringify(data, null, 2)}\n`);
}

async function testRollD6(): Promise<void> {
  console.log('🎲 Testing roll_d6...');
  const response = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      method: 'tools/call',
      params: { name: 'roll_d6' }
    })
  });
  console.log(`Status: ${response.status}`);
  const data = await response.json() as MCPResponse;
  console.log(`Response: ${JSON.stringify(data, null, 2)}\n`);
}

async function testRollD20(): Promise<void> {
  console.log('🎲 Testing roll_d20...');
  const response = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      method: 'tools/call',
      params: { name: 'roll_d20' }
    })
  });
  console.log(`Status: ${response.status}`);
  const data = await response.json() as MCPResponse;
  console.log(`Response: ${JSON.stringify(data, null, 2)}\n`);
}

async function main(): Promise<void> {
  console.log('=== MCP Dice Server Test ===\n');
  await testListTools();
  await testRollD6();
  await testRollD20();
}

main();

export {};
