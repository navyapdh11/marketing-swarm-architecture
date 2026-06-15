// lib/ai/swarm-orchestrator.ts
import { PlaybookConfig, PlaybookContext } from '../types';
import { PlaybookManager } from '../PlaybookManager';
import { ConnectorManager } from '../connector-manager';
import { AgentTask, SwarmResult } from './swarm-orchestrator';

export class SwarmOrchestrator {
  constructor(
    private connectorManager: ConnectorManager,
    private defaultConnectorId: string
  ) {}

  async executeSwarm(task: AgentTask, playbook: PlaybookConfig): Promise<SwarmResult> {
    const context: PlaybookContext = PlaybookManager.getPlaybookContext(playbook.vertical, task.postcode);
    
    // Generate context-aware prompts for agents
    const researchPrompt = PlaybookManager.generateAgentPrompt('StrategicIntelligenceAgent', context, task.suburb);
    const compliancePrompt = PlaybookManager.generateAgentPrompt('RegulatoryTrustArchitect', context, task.suburb);
    const seoPrompt = PlaybookManager.generateAgentPrompt('AEOStructuredDataArchitect', context, task.suburb);

    // Execute through ConnectorManager
    const intelligence = await this.connectorManager.executeConnector(this.defaultConnectorId, { ...task, prompt: researchPrompt });
    const compliance = await this.connectorManager.executeConnector(this.defaultConnectorId, { ...task, prompt: compliancePrompt });
    const content = await this.connectorManager.executeConnector(this.defaultConnectorId, { ...task, prompt: seoPrompt });

    return { intelligence, compliance, content };
  }
}
