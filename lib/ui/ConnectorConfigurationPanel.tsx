// lib/ui/ConnectorConfigurationPanel.tsx
import React, { useState } from 'react';
import { SwarmController } from '../ai/swarm-controller';

interface Props {
  controller: SwarmController;
}

export const ConnectorConfigurationPanel: React.FC<Props> = ({ controller }) => {
  const [activeConnector, setActiveConnector] = useState<string>('local-ollama');

  const handleConnectorChange = (id: string) => {
    setActiveConnector(id);
    controller.setActiveConnector(id);
  };

  return (
    <div className="p-6 bg-slate-900 text-white rounded-lg border border-slate-700 shadow-xl">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        ⚙️ Connector Configuration
      </h2>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1">Active Connector</label>
          <select 
            value={activeConnector}
            onChange={(e) => handleConnectorChange(e.target.value)}
            className="w-full bg-slate-800 p-2 rounded border border-slate-600"
          >
            <option value="local-ollama">Local LLM (Ollama)</option>
            <option value="marketing-agent">Marketing Agent API</option>
            <option value="search-grounding">Search/GMB Grounding</option>
          </select>
        </div>
      </div>
    </div>
  );
};
