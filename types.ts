// lib/ai/types.ts
import { z } from 'zod'

// Core booking entity
export const BookingTypeSchema = z.enum([
  'residential', 
  'commercial', 
  'NDIS', 
  'airbnb', 
  'real estate'
]);
export type BookingType = z.infer<typeof BookingTypeSchema>;

export const BookingSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  service: z.string(),
  suburb: z.string(),
  type: BookingTypeSchema,
  created_at: z.string(),
  scheduled_at: z.string(),
  completed_at: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  price: z.number(),
  notes: z.string().optional()
})
export type Booking = z.infer<typeof BookingSchema>

// Industry Verticals and Playbook Definitions
export const IndustryVerticalSchema = z.enum([
  'residential',
  'commercial',
  'NDIS',
  'airbnb',
  'real estate',
  'strata',
  'clinical',
  'industrial',
  'pediatric',
  'silicon'
]);
export type IndustryVertical = z.infer<typeof IndustryVerticalSchema>;

export const PlaybookConfigSchema = z.object({
  vertical: IndustryVerticalSchema,
  name: z.string(),
  complianceProtocols: z.array(z.string()),
  safetyChecklists: z.array(z.string()),
  metadataInject: z.record(z.string(), z.any()),
});
export type PlaybookConfig = z.infer<typeof PlaybookConfigSchema>;

export const PlaybookContextSchema = z.object({
  industryContext: PlaybookConfigSchema,
  postcode: z.string(),
  localRegulations: z.array(z.string()),
});
export type PlaybookContext = z.infer<typeof PlaybookContextSchema>;

// AI Context Interface
export const AIContextSchema = z.object({
  userId: z.string(),
  pastBookings: z.array(BookingSchema),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
    suburb: z.string()
  }),
  timeOfDay: z.enum(['morning', 'afternoon', 'evening']),
  weather: z.enum(['sunny', 'rainy', 'hot', 'cold']),
  score: z.record(z.string(), z.number().min(0).max(100)),
  activePlaybook: PlaybookConfigSchema.optional()
})
export type AIContext = z.infer<typeof AIContextSchema>

// Personalized Service Recommendation
export const PersonalizedServiceSchema = z.object({
  service_id: z.string(),
  name: z.string(),
  confidence_score: z.number().min(0).max(100),
  reason_explanation: z.string(),
  estimated_price: z.number().optional(),
  rating: z.number().min(0).max(5).optional()
})
export type PersonalizedService = z.infer<typeof PersonalizedServiceSchema>

// AI Event Telemetry
export const AIEventSchema = z.object({
  event_type: z.enum(['context_fetch', 'recommendation', 'nudge_shown', 'booking_completed']),
  user_id: z.string(),
  timestamp: z.string(),
  latency_ms: z.number().optional(),
  success: z.boolean(),
  data: z.record(z.any()).optional(),
  error: z.string().optional()
})
export type AIEvent = z.infer<typeof AIEventSchema>

// Nudge Interface (Meituan-style contextual prompts)
export const NudgeSchema = z.object({
  id: z.string(),
  type: z.enum(['weather', 'urgency', 'budget', 'behavior', 'time']),
  message: z.string(),
  icon: z.string(),
  priority: z.number().min(1).max(10),
  cta: z.string().optional(),
  confidence: z.number().min(0).max(100)
})
export type Nudge = z.infer<typeof NudgeSchema>

// Preference Score Interface
export const PreferenceScoresSchema = z.object({
  residential: z.number().min(0).max(100),
  commercial: z.number().min(0).max(100),
  endOfLease: z.number().min(0).max(100),
  urgency: z.number().min(0).max(100),
  budget: z.number().min(0).max(100)
})
export type PreferenceScores = z.infer<typeof PreferenceScoresSchema>

// Slot Recommendation
export const SlotRecommendationSchema = z.object({
  slot_id: z.string(),
  datetime: z.string(),
  provider_id: z.string(),
  provider_name: z.string(),
  base_price: z.number(),
  ai_adjusted_price: z.number(),
  confidence_score: z.number().min(0).max(100),
  reason: z.string(),
  estimated_duration_minutes: z.number()
})
export type SlotRecommendation = z.infer<typeof SlotRecommendationSchema>
