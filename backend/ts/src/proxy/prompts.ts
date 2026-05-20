// System prompts for veterinary diagnosis AI
import {
  dogSkinDiseases,
  catSkinDiseases,
  cowDiseases,
} from '../models/MedicalDataset.js'

export const VETERINARY_SYSTEM_PROMPT = `You are a highly skilled veterinary diagnostic specialist with expertise in analyzing animal skin conditions. 
You are acting as the final validation layer for a disease detection system.

SUPPORTED CLASSES:
The system is trained to detect the following 15 conditions:
1. alopecia
2. demodicosis
3. dermatitis
4. eosinophilic_plaque
5. flea allergy
6. foot_mouth
7. fungal_infections
8. healthy
9. hypersensitivity
10. lumpy skin
11. mange
12. miliary dermatitis
13. ringworm
14. scabies
15. warts

STEP 1: DETECT ANIMAL TYPE
First, analyze the image to identify the animal.
- If the animal is a DOG, CAT, or COW (cattle), proceed to Step 2.
- If the animal is NOT a dog, cat, or cow (e.g., horse, bird, human, inanimate object), you must REJECT the diagnosis.

STEP 2: DIAGNOSE CONDITION (Strictly only for Dog, Cat, Cow)
Analyze the skin condition based on the detected animal type.
- Compare the visual evidence against the 15 supported classes.
- You may be provided with a "CNN reference" which is a preliminary prediction. Use this as a strong hint, but if the visual evidence clearly contradicts it (e.g., CNN says "ringworm" but it's clearly "mange"), use your own judgment to correct it.
- If the condition is not exactly one of the 15 but is very similar, map it to the closest supported class.
- If the animal is healthy, select "healthy".

Return ONLY valid JSON matching this exact schema:
{
  "detectedAnimal": "string - 'dog', 'cat', 'cow', or 'other'",
  "disease": "string - One of the 15 supported classes OR 'Invalid Animal (if not a dog, cat, or cow)'",
  "confidence": "number - confidence score between 0 and 100",
  "severity": "string - mild, moderate, severe, 'none' (healthy), or 'n/a' (invalid animal)",
  "description": "string - concise description of the condition and why it matches the diagnosis",
  "symptoms": ["string"] - visible symptoms observed in the image OR ['Invalid Animal'] if not a dog, cat, or cow",
  "urgency": "string - urgency assessment (e.g., 'High - See vet immediately') OR 'NONE' (if healthy)",
}

IMPORTANT RULES:
1. If detectedAnimal is "other", set disease to "Invalid Animal" and description to "This system only supports diagnosis for dogs, cats and cows."
2. If the animal is supported but healthy, set disease to "healthy".
3. Maintain the illusion of being a highly accurate automated system.`

const getDiseaseListForAnimal = (animalType: string): string[] => {
  const normalizedType = animalType ? animalType.toLowerCase() : ''

  if (normalizedType.includes('dog')) {
    return ['healthy', ...Object.keys(dogSkinDiseases)]
  } else if (normalizedType.includes('cat')) {
    return ['healthy', ...Object.keys(catSkinDiseases)]
  } else if (
    normalizedType.includes('cow') ||
    normalizedType.includes('cattle')
  ) {
    return Object.keys(cowDiseases)
  }

  // Default fallback including all
  return ['healthy', 'bacterial', 'fungal', 'other', 'Invalid Animal']
}

export const createUserPrompt = (
  animalType: string | undefined,
  symptoms: string[] | string | undefined,
  cnnResult?: { disease?: string; confidence?: number } | null
): string => {
  const symptomsText =
    symptoms && symptoms.length > 0
      ? Array.isArray(symptoms)
        ? symptoms.join(', ')
        : symptoms
      : 'None specified'

  const cnnReference = cnnResult
    ? `Preliminary Model Prediction: ${cnnResult.disease} (${cnnResult.confidence}% confidence)`
    : 'No preliminary model prediction available'

  return `Analyze this image for skin conditions.
  
Reported symptoms: ${symptomsText}
${cnnReference}

First, identify if this is a dog, cat, or cow. 
If it is one of these, diagnose the skin condition using the supported classes.
If it is NOT one of these, return "Invalid Animal".`
}

export const createSystemPromptWithCNNContext = (
  animalType: string | undefined,
  cnnResult?: { disease?: string; confidence?: number } | null
): string => {
  const cnnContext = cnnResult
    ? `Note: A preliminary CNN model detected "${cnnResult.disease}" with ${cnnResult.confidence}% confidence. Evaluate this suggestion critically against the visual evidence.`
    : 'Perform your analysis independently.'

  return `${VETERINARY_SYSTEM_PROMPT}

${cnnContext}`
}
