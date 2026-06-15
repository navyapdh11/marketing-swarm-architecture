// ai-context-engine.ts
// Enterprise-grade AI context scoring and personalization engine
import { z } from 'zod'
import {
  AIContext,
  AIContextSchema,
  Booking,
  PersonalizedService,
  PersonalizedServiceSchema,
  PreferenceScores,
  PreferenceScoresSchema
} from './types'
import { PlaybookManager } from './PlaybookManager'

// ... (keep the rest of the existing code until getPersonalizedServices)

  /**
   * Get personalized service recommendations from Gemini with schema validation
   */
  async getPersonalizedServices(context: AIContext): Promise<PersonalizedService[]> {
    const sanitized = sanitizeUserContext({ ...context, userId: undefined } as any)
    
    // Inject playbook context if active
    let playbookContext = '';
    if (context.activePlaybook) {
      playbookContext = `
Industry Playbook Active: ${context.activePlaybook.name}
Compliance Protocols: ${context.activePlaybook.complianceProtocols.join(', ')}
Safety Checklist: ${context.activePlaybook.safetyChecklists.join(', ')}
`;
    }

    const prompt = `You are an enterprise AI personalization engine for a cleaning booking platform.

User Context (sanitized):
${JSON.stringify(sanitized, null, 2)}
${playbookContext}

Task:
1. Recommend TOP 3 cleaning services ranked by contextual relevance
2. Consider: past booking patterns, location, weather, time of day, budget signals, AND the active Industry Playbook (if provided).
3. Output ONLY a valid JSON array with no additional text

Output Format:
[
  {
    "service_id": "string (unique identifier)",
    "name": "string (service name)",
    "confidence_score": number (0-100),
    "reason_explanation": "string (max 100 chars, why recommended)",
    "estimated_price": number (optional),
    "rating": number (0-5, optional)
  }
]

CRITICAL: Return ONLY valid JSON array, nothing else.`

    try {
// ... (rest of the code)

  /**
   * Fallback heuristic recommendations when LLM fails
   */
  private getHeuristicRecommendations(context: AIContext): PersonalizedService[] {
    const isResidentialPreferred = context.score.residential > 60
    const isBudgetConscious = context.score.budget < 40

    return [
      {
        service_id: 'res-standard',
        name: isResidentialPreferred ? 'Standard Residential Clean' : 'Premium Deep Clean',
        confidence_score: 82,
        reason_explanation: isResidentialPreferred
          ? 'Matches your residential preference (8/10 bookings)'
          : 'Your typical high-quality choice',
        estimated_price: isBudgetConscious ? 149 : 249,
        rating: 4.8
      },
      {
        service_id: 'eco-quick',
        name: 'Eco Quick Clean',
        confidence_score: 68,
        reason_explanation: 'Popular in ' + context.location.suburb,
        estimated_price: 99,
        rating: 4.6
      },
      {
        service_id: 'com-special',
        name: 'Commercial Specialist',
        confidence_score: 55,
        reason_explanation: 'Alternative option based on time signals',
        estimated_price: 299,
        rating: 4.7
      }
    ]
  }

  /**
   * Determine time of day
   */
  private getTimeOfDay(): 'morning' | 'afternoon' | 'evening' {
    const hour = new Date().getHours()
    if (hour < 12) return 'morning'
    if (hour < 17) return 'afternoon'
    return 'evening'
  }
}
