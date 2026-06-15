// lib/ai/connector-manager.ts
import { AIConnector, ConnectorType } from './types';

export class ConnectorManager {
  private activeConnectors: Record<string, AIConnector> = {};

  registerConnector(connector: AIConnector) {
    this.activeConnectors[connector.id] = connector;
  }

  getConnector(id: string): AIConnector | undefined {
    return this.activeConnectors[id];
  }

  async executeConnector(id: string, payload: any): Promise<any> {
    const connector = this.activeConnectors[id];
    if (!connector) throw new Error(`Connector ${id} not found`);
    
    if (connector.status !== 'ONLINE') {
        console.warn(`Connector ${id} is ${connector.status}, returning stub fallback`);
        return { status: 'stubbed', data: 'fallback' };
    }

    return await connector.execute(payload);
  }
}
