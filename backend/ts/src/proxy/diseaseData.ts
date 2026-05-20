export interface DiseaseData {
    description: string
    symptoms: string[]
    treatment: {
        medication: string
        dosage: string
        topical: string
        additional: string[]
    }
    urgency: string
}

export const DISEASE_DATA: Record<string, DiseaseData> = {
    alopecia: {
        description: 'Hair loss that can be caused by allergies, parasites, or hormonal issues.',
        symptoms: ['Hair loss', 'Bald patches', 'Skin inflammation'],
        treatment: {
            medication: 'Treat underlying cause (parasites, allergy)',
            dosage: 'As prescribed',
            topical: 'Soothing shampoos',
            additional: ['Identify allergens', 'Parasite control'],
        },
        urgency: 'Low - Monitor and consult vet if symptoms worsen',
    },
    demodicosis: {
        description: 'Mange caused by Demodex mites, leading to hair loss and skin irritation.',
        symptoms: ['Hair loss around eyes/mouth', 'Red skin', 'Scales'],
        treatment: {
            medication: 'Miticide medication (Isoxazoline class)',
            dosage: 'As prescribed',
            topical: 'Medicated dips (Amitraz)',
            additional: ['Boost immune system', 'Stress reduction'],
        },
        urgency: 'Moderate - Schedule vet visit soon',
    },
    dermatitis: {
        description: 'General skin inflammation causing redness, swelling, and itching.',
        symptoms: ['Redness', 'Swelling', 'Itching', 'Pain'],
        treatment: {
            medication: 'Anti-inflammatory drugs (Apoquel, Cytopoint)',
            dosage: 'As prescribed',
            topical: 'Cortisone creams, Medicated shampoos',
            additional: ['Avoid irritants', 'Cool baths', 'Identify allergens'],
        },
        urgency: 'Moderate - Schedule vet visit soon',
    },
    eosinophilic_plaque: {
        description: 'Raised, red, itchy lesions often found on cats due to allergies.',
        symptoms: ['Raised red lesions', 'Intense itching', 'Ulceration'],
        treatment: {
            medication: 'Corticosteroids (Prednisolone), Cyclosporine',
            dosage: 'As prescribed',
            topical: 'Soothing sprays',
            additional: ['Flea control', 'Food trial', 'Avoid allergens'],
        },
        urgency: 'Moderate - Schedule vet visit soon',
    },
    flea_allergy: {
        description: 'Severe allergic reaction to flea bites causing intense itching and scabs.',
        symptoms: ['Intense scratching', 'Scabs', 'Hair loss at tail base'],
        treatment: {
            medication: 'Flea control products (Bravecto, NexGard)',
            dosage: 'Monthly',
            topical: 'Soothing sprays, Corticosteroids',
            additional: ['Treat home environment', 'Treat all pets'],
        },
        urgency: 'Moderate - Schedule vet visit soon',
    },
    foot_mouth: {
        description: 'Viral disease causing blisters in the mouth and on feet (affects livestock).',
        symptoms: ['Blisters on mouth/feet', 'Lameness', 'Fever'],
        treatment: {
            medication: 'Supportive care (No specific antiviral)',
            dosage: 'N/A',
            topical: 'Antiseptic sprays for ruptured blisters',
            additional: ['Keep area clean', 'Soft food', 'Isolation (Highly Contagious)', 'Notify authorities'],
        },
        urgency: 'High - Contagious/Serious: Isolate and see vet immediately',
    },
    fungal_infections: {
        description: 'Infections like yeast or ringworm causing scaling and itching.',
        symptoms: ['Itching', 'Greasy skin', 'Musty odor', 'Scaling'],
        treatment: {
            medication: 'Antifungal medication (Ketoconazole, Itraconazole)',
            dosage: 'As prescribed',
            topical: 'Antifungal shampoo (Miconazole, Chlorhexidine)',
            additional: ['Keep area dry', 'Wash bedding'],
        },
        urgency: 'Moderate - Schedule vet visit soon',
    },
    healthy: {
        description: 'No signs of skin disease detected. The skin appears healthy.',
        symptoms: ['Normal skin color', 'No irritation', 'Smooth coat'],
        treatment: {
            medication: 'None',
            dosage: 'N/A',
            topical: 'Regular grooming',
            additional: ['Maintain good diet', 'Regular checkups', 'Parasite prevention'],
        },
        urgency: 'No action needed - Continue regular care',
    },
    hypersensitivity: {
        description: 'Allergic reaction to food, environment, or parasites.',
        symptoms: ['Redness', 'Itching', 'Hives', 'Swelling'],
        treatment: {
            medication: 'Antihistamines, Corticosteroids',
            dosage: 'As prescribed',
            topical: 'Soothing lotions',
            additional: ['Hypoallergenic diet trial', 'Immunotherapy', 'Avoidance of allergens'],
        },
        urgency: 'Moderate - Schedule vet visit soon',
    },
    lumpy_skin: {
        description: 'Viral disease in cattle causing nodules on the skin.',
        symptoms: ['Nodules on skin', 'Fever', 'Swollen lymph nodes'],
        treatment: {
            medication: 'Supportive care, Antibiotics for secondary infections',
            dosage: 'As prescribed',
            topical: 'Antiseptic wound care',
            additional: ['Vaccination', 'Vector control', 'Isolation'],
        },
        urgency: 'High - Contagious/Serious: Isolate and see vet immediately',
    },
    mange_: {
        description: 'Skin disease caused by mites, leading to severe itching and hair loss.',
        symptoms: ['Severe itching', 'Thickened skin', 'Hair loss'],
        treatment: {
            medication: 'Ivermectin, Selamectin',
            dosage: 'As prescribed',
            topical: 'Lime sulfur dips',
            additional: ['Treat environment', 'Wash bedding'],
        },
        urgency: 'High - Contagious/Serious: Isolate and see vet immediately',
    },
    miliary_dermatitis: {
        description: 'Small, crusty bumps on the skin, often in cats due to allergies.',
        symptoms: ['Small crusty bumps', 'Itching', 'Hair thinning'],
        treatment: {
            medication: 'Corticosteroids, Flea control',
            dosage: 'As prescribed',
            topical: 'Soothing shampoos',
            additional: ['Treat secondary infections', 'Identify trigger'],
        },
        urgency: 'Moderate - Schedule vet visit soon',
    },
    ringworm: {
        description: 'Fungal infection causing circular, red, itchy patches.',
        symptoms: ['Circular red patches', 'Broken hair', 'Scaling'],
        treatment: {
            medication: 'Oral antifungals (Itraconazole)',
            dosage: 'As prescribed',
            topical: 'Lime sulfur dip, Antifungal creams',
            additional: ['Isolate animal', 'Disinfect environment', 'Highly contagious to humans'],
        },
        urgency: 'Moderate - Schedule vet visit soon',
    },
    scabies: {
        description: 'Highly contagious mange causing intense itching and crusting.',
        symptoms: ['Intense itching', 'Crusty skin', 'Hair loss'],
        treatment: {
            medication: 'Parasiticide (Selamectin, Ivermectin)',
            dosage: 'As prescribed',
            topical: 'Anti-itch medication',
            additional: ['Treat all contact animals', 'Wash bedding in hot water'],
        },
        urgency: 'High - Contagious/Serious: Isolate and see vet immediately',
    },
    warts: {
        description: 'Benign skin growths caused by viral infections.',
        symptoms: ['Cauliflower-like growths', 'Rough surface', 'Usually painless'],
        treatment: {
            medication: 'Often resolve on their own, Azithromycin in some cases',
            dosage: 'As prescribed',
            topical: 'N/A',
            additional: ['Surgical removal if irritated', 'Monitor for changes'],
        },
        urgency: 'Low - Monitor and consult vet if symptoms worsen',
    },
}
