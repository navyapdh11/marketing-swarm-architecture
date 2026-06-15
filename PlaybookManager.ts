// playbook-manager.ts
import { IndustryVertical, PlaybookConfig, PlaybookContext } from './types';

export const Playbooks: Record<IndustryVertical, PlaybookConfig> = {
  // ... (keep existing definitions)
  residential: {
    vertical: 'residential',
    name: 'Standard Residential',
    complianceProtocols: ['General safety', 'Privacy'],
    safetyChecklists: ['Pet safety', 'Access check'],
    metadataInject: { priority: 'standard' }
  },
  commercial: {
    vertical: 'commercial',
    name: 'Standard Commercial',
    complianceProtocols: ['Public liability', 'OHS'],
    safetyChecklists: ['Site induction'],
    metadataInject: { priority: 'high' }
  },
  NDIS: {
    vertical: 'NDIS',
    name: 'NDIS Care Standards',
    complianceProtocols: ['NDIS Code of Conduct', 'Privacy'],
    safetyChecklists: ['Incident reporting', 'Verification'],
    metadataInject: { priority: 'urgent' }
  },
  airbnb: {
    vertical: 'airbnb',
    name: 'Short-term Rental Ready',
    complianceProtocols: ['Guest safety'],
    safetyChecklists: ['Restocking', 'Deep clean'],
    metadataInject: { priority: 'fast' }
  },
  'real estate': {
    vertical: 'real estate',
    name: 'Real Estate Compliance',
    complianceProtocols: ['Bond cleaning standards'],
    safetyChecklists: ['Property check'],
    metadataInject: { priority: 'standard' }
  },
  strata: {
    vertical: 'strata',
    name: 'The Strata Sovereign',
    complianceProtocols: ['Residential tenancy act', 'Mold prevention'],
    safetyChecklists: ['Access control', 'Shared space protocols'],
    metadataInject: { priority: 'high' }
  },
  clinical: {
    vertical: 'clinical',
    name: 'The Clinical Sanctuary',
    complianceProtocols: ['Clinical-grade standards', 'Infection control'],
    safetyChecklists: ['Cross-contamination protocols', 'Health audit'],
    metadataInject: { priority: 'critical' }
  },
  industrial: {
    vertical: 'industrial',
    name: 'The Industrial Titan',
    complianceProtocols: ['OSHA/WHS site safety', 'Dangerous goods'],
    safetyChecklists: ['Hazard check', 'Machinery protocols'],
    metadataInject: { priority: 'high' }
  },
  pediatric: {
    vertical: 'pediatric',
    name: 'The Pediatric Fortress',
    complianceProtocols: ['Non-toxic sanitization', 'WWCC compliance'],
    safetyChecklists: ['Allergen control', 'Security'],
    metadataInject: { priority: 'urgent' }
  },
  silicon: {
    vertical: 'silicon',
    name: 'The Silicon Cleanroom',
    complianceProtocols: ['ESD mitigation', 'Particle-count mitigation'],
    safetyChecklists: ['Sensitive tech protocols', 'Server room access'],
    metadataInject: { priority: 'critical' }
  }
};

export class PlaybookManager {
  static getPlaybook(vertical: IndustryVertical): PlaybookConfig {
    return Playbooks[vertical] || Playbooks['residential'];
  }

  static getPlaybookContext(vertical: IndustryVertical, postcode: string): any {
    const config = this.getPlaybook(vertical);
    return {
      industryContext: config,
      postcode,
      localRegulations: config.complianceProtocols
    };
  }

  /**
   * Generates agent-specific prompts based on playbook context
   */
  static generateAgentPrompt(
    agentId: string, 
    context: PlaybookContext, 
    suburb: string
  ): string {
    const { industryContext, postcode } = context;
    
    return `
You are the ${agentId} for AASTACLEAN in ${suburb} (${postcode}).
Target Vertical: ${industryContext.name}
Strict Compliance: ${industryContext.complianceProtocols.join(', ')}
Required Safety: ${industryContext.safetyChecklists.join(', ')}
Metadata Constraints: ${JSON.stringify(industryContext.metadataInject)}

Generate outputs adhering strictly to these institutional standards.
`;
  }
}
