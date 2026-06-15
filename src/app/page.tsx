// src/app/page.tsx
'use client';
import { ConnectorConfigurationPanel } from '../../lib/ui/ConnectorConfigurationPanel';
import { SwarmController } from '../../lib/ai/swarm-controller';
import { ConnectorManager } from '../../lib/ai/connector-manager';

// Instantiate bridge for UI testing
const connectorManager = new ConnectorManager();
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

export default function Dashboard() {
  return (
    <main>
      <h1 className="text-3xl font-bold mb-8">AASTACLEAN Agent Dashboard</h1>
      <ConnectorConfigurationPanel controller={controller} />
    </main>
  );
}
