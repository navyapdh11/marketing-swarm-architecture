// lib/ai/agents/agents.ts
import { AgentTask } from './swarm-orchestrator';
import { ConnectorManager } from '../connector-manager';

/**
 * Agent definitions optimized for E-E-A-T and AEO
 */

export const StrategicIntelligenceAgent = {
  id: 'strategic-intelligence',
  execute: async (task: AgentTask, connector: ConnectorManager, connectorId: string) => {
    return await connector.executeConnector(connectorId, { ...task, agent: 'StrategicIntelligence' });
  }
};

export const RegulatoryTrustArchitect = {
  id: 'regulatory-trust-architect',
  execute: async (task: AgentTask, connector: ConnectorManager, connectorId: string) => {
    return await connector.executeConnector(connectorId, { ...task, agent: 'RegulatoryTrust' });
  }
};

export const AEOStructuredDataArchitect = {
  id: 'aeo-structured-data-architect',
  execute: async (task: AgentTask, connector: ConnectorManager, connectorId: string) => {
    return await connector.executeConnector(connectorId, { ...task, agent: 'AEOStructuredData' });
  }
};
