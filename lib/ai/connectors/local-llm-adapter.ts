// lib/ai/connectors/local-llm-adapter.ts
import { AIConnector, ConnectorType } from '../types';

/**
 * Standardized adapter for local inference engines
 * Supports Ollama, LM Studio, and llama.cpp (OpenAI-compatible endpoints)
 */
export class LocalLLMConnector implements AIConnector {
  constructor(
    public id: string,
    public name: string,
    public endpointUrl: string, // e.g., http://localhost:11434, http://localhost:8080
    public modelName: string
  ) {}

  status: 'ONLINE' | 'OFFLINE' | 'UNCONFIGURED' = 'ONLINE';
  type: ConnectorType = 'LOCAL_LLM';
  metrics = { latencyMs: 0, tokensProcessed: 0, lastSyncedAt: new Date().toISOString() };

  async execute(payload: any): Promise<any> {
    // Standard OpenAI-compatible API request
    const response = await fetch(`${this.endpointUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: this.modelName,
        messages: [{ role: 'user', content: payload.prompt }],
      }),
    });
    
    if (!response.ok) throw new Error(`Local LLM API error: ${response.statusText}`);
    return await response.json();
  }
}
