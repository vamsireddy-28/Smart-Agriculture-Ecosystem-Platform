from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random

app = FastAPI()

# Allow CORS so the React frontend can talk to Python directly or via Node
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CropPlanRequest(BaseModel):
    location: str
    soilType: str
    landSize: float
    budget: float

@app.post("/predict/crop-plan")
async def predict_crop_plan(request: CropPlanRequest):
    # Mock AI logic for Crop Planning
    crops = ["Wheat", "Cotton", "Rice", "Chilli", "Tomato", "Sugarcane"]
    suggested_crop = random.choice(crops)
    
    expected_yield = request.landSize * random.uniform(15.0, 30.0)
    expected_profit = request.budget * random.uniform(1.2, 3.5)
    risk = random.randint(5, 30)
    
    management_plan = [
        {"stage": "1. Soil Preparation & Testing", "details": "Test soil for pH (ideal 5.5-7.5). Add 5-10 tons/acre of Farmyard Manure (FYM) or 1-2 tons of Vermicompost. Deep plough and level the field."},
        {"stage": "2. Seed Selection & Treatment", "details": "Select high-quality, disease-resistant certified seeds. Treat seeds with fungicides or biofertilizers (like Trichoderma) to protect against fungal diseases."},
        {"stage": "3. Sowing", "details": "Ensure proper spacing and depth using line sowing, dibbling, or transplanting based on the crop. Time the sowing with favorable weather."},
        {"stage": "4. Fertilizer Management", "details": "Basal Dose (before sowing): DAP, SSP, and Organic manure. Top Dressing (during growth): Urea and Potassium. Apply micronutrients like Zinc or Boron if leaves yellow."},
        {"stage": "5. Irrigation Management", "details": "Provide water at critical stages (germination, flowering, fruiting). Prefer Drip or Sprinkler irrigation to save 40-60% water and prevent waterlogging."},
        {"stage": "6. Weed Management", "details": "Remove weeds regularly via manual or mechanical power weeders. Use pre-emergence herbicides like Glyphosate carefully before planting."},
        {"stage": "7. Pest & Disease Management", "details": "Monitor weekly for aphids, whiteflies, or caterpillars. Use Neem oil and Trichogramma as biological controls before resorting to chemical pesticides."},
        {"stage": "8. Harvesting & Storage", "details": "Harvest at the right maturity stage. Dry produce properly to reduce moisture content. Store in a clean, dry, pest-free warehouse or silo."},
        {"stage": "9. Marketing", "details": "Sell at local markets, government procurement centers, FPOs, or online agricultural marketplaces when prices are favorable."}
    ]
    
    return {
        "suggestedCrop": suggested_crop,
        "expectedYield": round(expected_yield, 2),
        "expectedProfit": round(expected_profit, 2),
        "riskPercentage": risk,
        "message": f"Based on your soil ({request.soilType}) and budget, {suggested_crop} is highly recommended.",
        "managementPlan": management_plan
    }

@app.post("/predict/disease")
async def predict_disease(file: UploadFile = File(...)):
    # Mock AI logic for Disease Detection (CNN)
    diseases = [
        {
            "name": "Bacterial Leaf Spot", 
            "treatment": "Apply Copper Fungicide immediately.",
            "fertilizers": "Copper-based fungicides, Balanced NPK to boost immunity.",
            "precautions": "Avoid overhead watering. Remove and destroy infected leaves."
        },
        {
            "name": "Wheat Rust", 
            "treatment": "Use Triazole fungicides and remove infected plants.",
            "fertilizers": "Triazole fungicides, Potassium-rich fertilizers.",
            "precautions": "Use rust-resistant varieties. Ensure proper spacing for airflow."
        },
        {
            "name": "Early Blight", 
            "treatment": "Ensure crop rotation and apply chlorothalonil.",
            "fertilizers": "Chlorothalonil, Mancozeb fungicides.",
            "precautions": "Practice crop rotation. Water at the base of the plant."
        },
        {
            "name": "Healthy", 
            "treatment": "No treatment needed. Your crop looks great!",
            "fertilizers": "Standard organic compost or NPK as per crop requirement.",
            "precautions": "Maintain regular monitoring and standard hygiene."
        }
    ]
    
    prediction = random.choice(diseases)
    confidence = random.uniform(85.0, 99.9)
    
    return {
        "filename": file.filename,
        "predictedDisease": prediction["name"],
        "confidenceScore": round(confidence, 2),
        "treatmentRecommendation": prediction["treatment"],
        "fertilizers": prediction["fertilizers"],
        "precautions": prediction["precautions"]
    }

@app.get("/")
def read_root():
    return {"message": "Python AI Module is running!"}
