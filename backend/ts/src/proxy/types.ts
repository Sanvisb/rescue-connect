import { z } from 'zod'

// Type for Flask server response
export interface FlaskResult {
  disease?: string
  confidence?: number
  severity?: string
  description?: string
  symptoms?: string[]
  treatment?: {
    medication: string
    dosage: string
    topical: string
    additional: string[]
  }
  urgency?: string
  analysisTime?: string
  all_probabilities?: Record<string, number>
  model_used?: string
  model_status?: string
}

// Zod schema for structured response validation
export const DiagnosisSchema = z.object({
  disease: z.string(),
  confidence: z.number(),
  severity: z.string(),
  description: z.string(),
  symptoms: z.array(z.string()),
  // treatment is now hardcoded, so we don't expect it from the model
  urgency: z.string(),
  detectedAnimal: z.enum(['dog', 'cat', 'cow', 'other']).optional(),
})

export type Diagnosis = z.infer<typeof DiagnosisSchema>

// Input types for diagnosis
export interface DiagnosisInput {
  imageBuffer: Buffer
  mimeType: string
  animalType?: string
  symptoms?: string[] | string
}

// Final result type returned to client
export interface DiagnosisResult extends Diagnosis {
  treatment: {
    medication: string
    dosage: string
    topical: string
    additional: string[]
  }
  analysisTime: string
  processingTimeMs: number
  modelUsed: string
  cnnReference?: {
    disease?: string
    confidence?: number
    note: string
  } | null
}
