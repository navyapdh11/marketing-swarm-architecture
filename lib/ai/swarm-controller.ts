// lib/ai/swarm-controller.ts
import { ConnectorManager } from './connector-manager';
import { SwarmOrchestrator } from './agents/swarm-orchestrator';
import { PlaybookConfig } from './types';
import { AgentTask } from './agents/swarm-orchestrator';

/**
 * Top-level bridge between UI and Backend Orchestrator
 */
export class SwarmController {
  private orchestrator: SwarmOrchestrator;
  private activeConnectorId: string;

  constructor(private connectorManager: ConnectorManager, private defaultConnectorId: string) {
    this.activeConnectorId = defaultConnectorId;
    this.orchestrator = new SwarmOrchestrator(connectorManager, defaultConnectorId);
  }

  setActiveConnector(id: string) {
    this.activeConnectorId = id;
    this.orchestrator = new SwarmOrchestrator(this.connectorManager, id);
  }

  async runMarketingSwarm(task: AgentTask, playbook: PlaybookConfig) {
    return await this.orchestrator.executeSwarm(task, playbook);
  }

  getConnectorStatus(id: string) {
    return this.connectorManager.getConnector(id);
  }
}
