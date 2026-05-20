from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json
import numpy as np
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'
import keras
import tensorflow as tf
from PIL import Image
import io
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Configure upload settings
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Load your actual CNN model
# Path relative to the project root (two levels up from backend/py/)
MODEL_PATH = '../../disease_Model/model_v3_mobilenet/model_v3.h5'
CLASS_NAMES_PATH = '../../disease_Model/model_v3_mobilenet/class_names.txt'

try:
    print("🔄 Loading CNN model...")
    
    # Load model directly with Keras 3
    # We use compile=False because we only need it for inference, not training
    model = keras.models.load_model(MODEL_PATH, compile=False)
    
    print("✅ CNN model loaded successfully!")
    
    # Load class names
    with open(CLASS_NAMES_PATH, 'r') as f:
        CLASS_NAMES = [line.strip() for line in f.readlines()]
    print(f"✅ Loaded {len(CLASS_NAMES)} classes: {CLASS_NAMES}")
    
    MODEL_LOADED = True
    
except Exception as e:
    print(f"❌ Error loading model: {e}")
    import traceback
    traceback.print_exc()
    print("🔄 Falling back to mock predictions")
    model = None
    CLASS_NAMES = ['alopecia', 'demodicosis', 'dermatitis', 'eosinophilic_plaque', 'flea_allergy', 'foot_mouth', 'fungal_infections', 'healthy', 'hypersensitivity', 'lumpy_skin', 'mange_', 'miliary_dermatitis', 'ringworm', 'scabies', 'warts']
    MODEL_LOADED = False

def preprocess_image(image):
    """
    Preprocess image for model
    """
    try:
        # Resize to the input size your model expects (224x224 for MobileNetV2)
        target_size = (224, 224)
        image = image.resize(target_size)
        
        # Convert to RGB if not already
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Convert to numpy array
        img_array = np.array(image)
        
        # Preprocess input using MobileNetV2's preprocess_input
        # This scales pixel values to [-1, 1]
        img_array = keras.applications.mobilenet_v2.preprocess_input(img_array)
        
        # Add batch dimension
        img_array = np.expand_dims(img_array, axis=0)
        
        return img_array
        
    except Exception as e:
        print(f"Error preprocessing image: {e}")
        return None

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/analyze', methods=['POST'])
def analyze_disease():
    try:
        # Check if file is present
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        animal_type = request.form.get('animalType', 'dog')
        symptoms = request.form.get('symptoms', '[]')
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            
            if MODEL_LOADED and model is not None:
                # 🚀 USE ACTUAL CNN MODEL
                try:
                    # Open and preprocess the image
                    image = Image.open(file.stream)
                    processed_image = preprocess_image(image)
                    
                    if processed_image is None:
                        raise Exception("Failed to preprocess image")
                    
                    # Make prediction using your trained model
                    predictions = model.predict(processed_image, verbose=0)
                    
                    # Get the predicted class and confidence
                    predicted_class_index = np.argmax(predictions[0])
                    predicted_class = CLASS_NAMES[predicted_class_index]
                    confidence = float(predictions[0][predicted_class_index]) * 100
                    
                    # Get all probabilities
                    all_probabilities = {
                        CLASS_NAMES[i]: round(float(predictions[0][i]) * 100, 1) 
                        for i in range(len(CLASS_NAMES))
                    }
                    
                    print(f"🔍 CNN Model Prediction: {predicted_class} ({confidence:.1f}% confidence)")
                    
                    result = {
                        'disease': predicted_class,
                        'confidence': round(confidence, 1),
                        'severity': get_severity(predicted_class, confidence),
                        'description': get_disease_description(predicted_class),
                        'symptoms': get_symptoms(predicted_class),
                        'treatment': get_treatment_recommendations(predicted_class),
                        'urgency': get_urgency_level(predicted_class, confidence),
                        'all_probabilities': all_probabilities,
                        'model_used': 'CNN',
                        'model_status': 'active'
                    }
                    
                    return jsonify(result)
                    
                except Exception as model_error:
                    print(f"❌ CNN Model error: {model_error}")
                    print("🔄 Falling back to mock predictions")
                    # Fall through to mock predictions
            
            # 🎭 FALLBACK TO MOCK DATA (if model fails or not loaded)
            import random
            
            # Generate random probabilities for top 3 classes
            top_classes = random.sample(CLASS_NAMES, 3)
            probs = np.random.dirichlet(np.ones(3), size=1)[0] * 100
            
            probabilities = {
                top_classes[i]: probs[i]
                for i in range(3)
            }
            
            predicted_class = max(probabilities.keys(), key=lambda k: probabilities[k])
            confidence = probabilities[predicted_class]
            
            result = {
                'disease': predicted_class,
                'confidence': round(confidence, 1),
                'severity': get_severity(predicted_class, confidence),
                'description': get_disease_description(predicted_class),
                'symptoms': get_symptoms(predicted_class),
                'treatment': get_treatment_recommendations(predicted_class),
                'urgency': get_urgency_level(predicted_class, confidence),
                'all_probabilities': probabilities,
                'model_used': 'Mock',
                'model_status': 'fallback'
            }
            
            print(f"🎭 Mock prediction: {predicted_class} ({confidence:.1f}% confidence)")
            return jsonify(result)
        
        return jsonify({'error': 'Invalid file type'}), 400
        
    except Exception as e:
        print(f"❌ Error during analysis: {str(e)}")
        return jsonify({'error': str(e)}), 500

def get_severity(disease, confidence):
    if disease == 'healthy':
        return 'low'
    elif confidence > 80:
        return 'high'
    elif confidence > 60:
        return 'medium'
    else:
        return 'low'

def get_disease_description(disease):
    descriptions = {
        'alopecia': 'Hair loss that can be caused by allergies, parasites, or hormonal issues.',
        'demodicosis': 'Mange caused by Demodex mites, leading to hair loss and skin irritation.',
        'dermatitis': 'General skin inflammation causing redness, swelling, and itching.',
        'eosinophilic_plaque': 'Raised, red, itchy lesions often found on cats due to allergies.',
        'flea_allergy': 'Severe allergic reaction to flea bites causing intense itching and scabs.',
        'foot_mouth': 'Viral disease causing blisters in the mouth and on feet (affects livestock).',
        'fungal_infections': 'Infections like yeast or ringworm causing scaling and itching.',
        'healthy': 'No signs of skin disease detected. The skin appears healthy.',
        'hypersensitivity': 'Allergic reaction to food, environment, or parasites.',
        'lumpy_skin': 'Viral disease in cattle causing nodules on the skin.',
        'mange_': 'Skin disease caused by mites, leading to severe itching and hair loss.',
        'miliary_dermatitis': 'Small, crusty bumps on the skin, often in cats due to allergies.',
        'ringworm': 'Fungal infection causing circular, red, itchy patches.',
        'scabies': 'Highly contagious mange causing intense itching and crusting.',
        'warts': 'Benign skin growths caused by viral infections.'
    }
    return descriptions.get(disease, 'Condition requires veterinary assessment.')

def get_symptoms(disease):
    symptoms_map = {
        'alopecia': ['Hair loss', 'Bald patches', 'Skin inflammation'],
        'demodicosis': ['Hair loss around eyes/mouth', 'Red skin', 'Scales'],
        'dermatitis': ['Redness', 'Swelling', 'Itching', 'Pain'],
        'eosinophilic_plaque': ['Raised red lesions', 'Intense itching', 'Ulceration'],
        'flea_allergy': ['Intense scratching', 'Scabs', 'Hair loss at tail base'],
        'foot_mouth': ['Blisters on mouth/feet', 'Lameness', 'Fever'],
        'fungal_infections': ['Itching', 'Greasy skin', 'Musty odor', 'Scaling'],
        'healthy': ['Normal skin color', 'No irritation', 'Smooth coat'],
        'hypersensitivity': ['Redness', 'Itching', 'Hives', 'Swelling'],
        'lumpy_skin': ['Nodules on skin', 'Fever', 'Swollen lymph nodes'],
        'mange_': ['Severe itching', 'Thickened skin', 'Hair loss'],
        'miliary_dermatitis': ['Small crusty bumps', 'Itching', 'Hair thinning'],
        'ringworm': ['Circular red patches', 'Broken hair', 'Scaling'],
        'scabies': ['Intense itching', 'Crusty skin', 'Hair loss'],
        'warts': ['Cauliflower-like growths', 'Rough surface', 'Usually painless']
    }
    return symptoms_map.get(disease, [])

def get_treatment_recommendations(disease):
    treatments = {
        'alopecia': {
            'medication': 'Treat underlying cause (parasites, allergy)',
            'dosage': 'As prescribed',
            'topical': 'Soothing shampoos',
            'additional': ['Identify allergens', 'Parasite control']
        },
        'demodicosis': {
            'medication': 'Miticide medication',
            'dosage': 'As prescribed',
            'topical': 'Medicated dips',
            'additional': ['Boost immune system', 'Stress reduction']
        },
        'dermatitis': {
            'medication': 'Anti-inflammatory drugs',
            'dosage': 'As prescribed',
            'topical': 'Cortisone creams',
            'additional': ['Avoid irritants', 'Cool baths']
        },
        'flea_allergy': {
            'medication': 'Flea control products',
            'dosage': 'Monthly',
            'topical': 'Soothing sprays',
            'additional': ['Treat home environment', 'Treat all pets']
        },
        'fungal_infections': {
            'medication': 'Antifungal medication',
            'dosage': 'As prescribed',
            'topical': 'Antifungal shampoo',
            'additional': ['Keep area dry', 'Wash bedding']
        },
        'healthy': {
            'medication': 'None',
            'dosage': 'N/A',
            'topical': 'Regular grooming',
            'additional': ['Maintain good diet', 'Regular checkups']
        },
        'ringworm': {
            'medication': 'Oral antifungals',
            'dosage': 'As prescribed',
            'topical': 'Lime sulfur dip',
            'additional': ['Isolate animal', 'Disinfect environment']
        },
        'scabies': {
            'medication': 'Parasiticide',
            'dosage': 'As prescribed',
            'topical': 'Anti-itch medication',
            'additional': ['Treat all contact animals', 'Wash bedding in hot water']
        }
    }
    return treatments.get(disease, {'medication': 'Consult veterinarian', 'dosage': 'N/A', 'topical': 'N/A', 'additional': ['Keep area clean']})

def get_urgency_level(disease, confidence):
    if disease == 'healthy':
        return 'No action needed - Continue regular care'
    elif disease in ['foot_mouth', 'lumpy_skin', 'scabies'] and confidence > 70:
        return 'High - Contagious/Serious: Isolate and see vet immediately'
    elif confidence > 80:
        return 'Moderate - Schedule vet visit soon'
    else:
        return 'Low - Monitor and consult vet if symptoms worsen'

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'Flask server running'})

if __name__ == '__main__':
    os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    print("🚀 Starting Animal Skin Disease Prediction API...")
    print("📡 Server running on: http://localhost:5001")
    print("🔗 API endpoint: http://localhost:5001/api/analyze")
    print("❤️  Health check: http://localhost:5001/api/health")
    print("\n📝 Ready to connect with your CNN model!")
    app.run(debug=True, host='0.0.0.0', port=5001)
