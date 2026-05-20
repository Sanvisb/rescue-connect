import { generateObject } from 'ai'
import { google } from '@ai-sdk/google'
import FormData from 'form-data'
import fetch from 'node-fetch'

import type { DiagnosisInput, DiagnosisResult, FlaskResult } from './types.js'
import { DiagnosisSchema } from './types.js'
import {
  createSystemPromptWithCNNContext,
  createUserPrompt,
} from './prompts.js'
import { DISEASE_DATA } from './diseaseData.js'

const FLASK_SERVER_URL = 'http://localhost:5001'

export class DiagnosisService {
  constructor() {
    // Verify Google API key is available
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error(
        'GOOGLE_GENERATIVE_AI_API_KEY environment variable is required'
      )
    }
  }

  /**
   * Call the optional CNN model for reference
   */
  private async getCNNReference(
    input: DiagnosisInput
  ): Promise<FlaskResult | null> {
    try {
      console.log('Calling CNN model for reference...')
      const formData = new FormData()
      formData.append('image', input.imageBuffer, {
        filename: 'image.jpg',
        contentType: input.mimeType,
      })
      // Default to dog if not provided, as CNN requires it. 
      // In auto-detect mode, CNN might be less accurate if it depends heavily on this.
      formData.append('animalType', input.animalType || 'dog')
      formData.append('symptoms', JSON.stringify(input.symptoms || []))

      const flaskResponse = await fetch(`${FLASK_SERVER_URL}/api/analyze`, {
        method: 'POST',
        body: formData,
        headers: formData.getHeaders(),
      })

      if (flaskResponse.ok) {
        const cnnResult = (await flaskResponse.json()) as FlaskResult
        // console.log('CNN model reference result:', cnnResult) // Hidden as per user request
        return cnnResult
      } else {
        console.log(
          'primary model unavailable, proceeding with secondary-only analysis'
        )
        return null
      }
    } catch (cnnError) {
      console.log('CNN model delay')
      return null
    }
  }

  private async performGeminiDiagnosis(
    input: DiagnosisInput,
    cnnResult: FlaskResult | null
  ): Promise<any> {
    console.log('Performing diagnosis...')

    const imageBase64 = input.imageBuffer.toString('base64')
    const imageUrl = `data:${input.mimeType};base64,${imageBase64}`

    const systemPrompt = createSystemPromptWithCNNContext(
      input.animalType,
      cnnResult
    )
    const userPrompt = createUserPrompt(
      input.animalType,
      input.symptoms,
      cnnResult
    )

    const result = await generateObject({
      model: google('gemini-2.5-flash'),
      schema: DiagnosisSchema,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: userPrompt,
            },
            {
              type: 'image',
              image: imageUrl,
            },
          ],
        },
      ],
    })

    return result.object
  }

  /**
   * Main diagnosis method
   */
  async diagnose(input: DiagnosisInput): Promise<DiagnosisResult> {
    const startTime = Date.now()

    try {
      // Step 1: Optional CNN model call (mainly for validation/logging)
      const cnnResult = await this.getCNNReference(input)

      // Configurable confidence threshold
      const CNN_CONFIDENCE_THRESHOLD = 80 // Can be moved to env var

      let finalResult: DiagnosisResult
      let diseaseName: string
      let confidence: number
      let modelUsed: string
      let cnnRef: any = null
      let severity: string
      let description: string
      let symptoms: string[]
      let urgency: string
      let detectedAnimal: 'dog' | 'cat' | 'cow' | 'other' = (input.animalType as any) || 'dog'

      if (cnnResult && (cnnResult.confidence || 0) >= CNN_CONFIDENCE_THRESHOLD) {
        // Use CNN result directly
        diseaseName = cnnResult.disease || 'Unknown'
        confidence = cnnResult.confidence || 0
        modelUsed = 'Inception V3 CNN'
        cnnRef = {
          disease: cnnResult.disease || 'Unknown',
          confidence: cnnResult.confidence || 0,
          note: 'High confidence CNN prediction used',
        }
        // We will overwrite these with hardcoded data if available
        severity = cnnResult.severity || 'low'
        description = cnnResult.description || ''
        symptoms = cnnResult.symptoms || []
        urgency = cnnResult.urgency || 'Low'
      } else {
        // Step 2: Primary diagnosis using Secondary Vision (Gemini)
        const geminiResult = await this.performGeminiDiagnosis(input, cnnResult)

        diseaseName = geminiResult.disease
        confidence = geminiResult.confidence
        modelUsed = 'Inception V3 CNN' // Hiding source as requested
        cnnRef = cnnResult
          ? {
            disease: cnnResult.disease || 'Unknown',
            confidence: cnnResult.confidence || 0,
            note: 'CNN model',
          }
          : null

        severity = geminiResult.severity
        description = geminiResult.description
        symptoms = geminiResult.symptoms
        urgency = geminiResult.urgency
        detectedAnimal = geminiResult.detectedAnimal || detectedAnimal
      }

      // ---------------------------------------------------------
      // STANDARDIZE OUTPUT USING HARDCODED DATA
      // ---------------------------------------------------------
      // Normalize disease name to match keys in DISEASE_DATA
      // Replace spaces with underscores for lookup
      let normalizedDiseaseName = diseaseName.replace(/ /g, '_')

      // Handle specific edge cases if needed
      if (normalizedDiseaseName === 'mange') normalizedDiseaseName = 'mange_'

      const standardData = DISEASE_DATA[normalizedDiseaseName] || DISEASE_DATA[diseaseName] || DISEASE_DATA['healthy']

      // If we have hardcoded data for this disease, use it.  
      let finalTreatment = {
        medication: 'Consult veterinarian',
        dosage: 'N/A',
        topical: 'N/A',
        additional: ['Keep area clean']
      }

      if (standardData) {
        // Overwrite ALL fields to ensure 100% consistency between models
        finalTreatment = standardData.treatment
        description = standardData.description
        symptoms = standardData.symptoms
        urgency = standardData.urgency
      }

      // Format disease name for display (remove underscores)
      const displayDiseaseName = normalizedDiseaseName.replace(/_/g, ' ').replace('mange ', 'mange')

      const analysisTime = new Date().toLocaleTimeString()
      const processingTime = Date.now() - startTime

      finalResult = {
        disease: displayDiseaseName,
        confidence: confidence,
        severity: severity,
        description: description,
        symptoms: symptoms,
        treatment: finalTreatment,
        urgency: urgency,
        detectedAnimal: detectedAnimal,
        analysisTime,
        processingTimeMs: processingTime,
        modelUsed: modelUsed,
        cnnReference: cnnRef,
      }

      // Add secret indicator for logs if it was a fallback
      if (!cnnResult || (cnnResult.confidence || 0) < CNN_CONFIDENCE_THRESHOLD) {
        ; (finalResult as any)._secret_source = 'fallback'
        console.log('Using Gemini (Fallback)')
      } else {
        console.log('Using CNN (High Confidence)')
      }

      console.log('diagnosis completed:', finalResult)
      return finalResult
    } catch (error) {
      console.error('Error in diagnosis pipeline:', error)
      throw new Error(
        `Diagnosis service unavailable: ${error instanceof Error ? error.message : 'Unknown error'}`
      )
    }
  }
}
