// scripts/test-swarm.ts
import { ConnectorManager } from '../lib/ai/connector-manager';
import { SwarmController } from '../lib/ai/swarm-controller';
import { PlaybookManager } from '../lib/ai/PlaybookManager';

async function runTest() {
  const connectorManager = new ConnectorManager();
  
  // Register a stub connector
  connectorManager.registerConnector({
    id: 'local-ollama',
    name: 'Ollama',
    type: 'LOCAL_LLM',
    endpointUrl: 'http://localhost:11434',
    status: 'ONLINE',
    metrics: { latencyMs: 0, tokensProcessed: 0, lastSyncedAt: '' },
    execute: async (payload) => ({ status: 'success', data: `Generated for ${payload.suburb}` })
  });

  const controller = new SwarmController(connectorManager, 'local-ollama');
  
  const result = await controller.runMarketingSwarm(
    { suburb: 'Subiaco', postcode: '6008', industry: 'strata' },
    PlaybookManager.getPlaybook('strata')
  );

  console.log('Swarm Execution Result:', JSON.stringify(result, null, 2));
}

runTest();
