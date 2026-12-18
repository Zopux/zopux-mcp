#!/usr/bin/env node
/**
 * Zero-dependency Node 18+ example calling Zopux Jobs MCP (https://zopux.com/jobs/mcp).
 */
const MCP_ENDPOINT = 'https://zopux.com/jobs/mcp';

async function rpc(method, params = {}, id = 1) {
  const res = await fetch(MCP_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

const tools = await rpc('tools/list', {}, 1);
console.log('Available Zopux MCP tools:', JSON.stringify(tools, null, 2));

const sample = await rpc('tools/call', {
  name: 'search_verified_jobs',
  arguments: { location: 'hong-kong', skill: 'quant', limit: 3 }
}, 2);
console.log('Sample search_verified_jobs output:', JSON.stringify(sample, null, 2));
