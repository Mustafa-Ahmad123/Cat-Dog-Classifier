from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import io
import numpy as np
from PIL import Image
import tensorflow as tf

app = FastAPI(title="Cat vs Dog Classifier API")

# 1. Load your Keras model from the model directory
MODEL_PATH = "model/cat_dog_classifier.keras"
model = tf.keras.models.load_model(MODEL_PATH)

# Set the target image size your model expects (update if your model uses 150, etc.)
IMG_SIZE = (256,256)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Classifier Backend is running successfully"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Uploaded file must be an image.")
    
    try:
        # 2. Read file bytes and convert to PIL Image
        contents = await file.read()
        image = Image.open(io.BytesIO(contents)).convert("RGB")
        
        # 3. Resize and preprocess image to match model input format
        image = image.resize(IMG_SIZE)
        img_array = np.array(image) / 255.0  # Normalize pixel values to [0, 1]
        img_array = np.expand_dims(img_array, axis=0)  # Add batch dimension (1, 224, 224, 3)
        
        # 4. Run model prediction
        predictions = model.predict(img_array)
        score = float(predictions[0][0])  # Assumes a single sigmoid output layer
        
        # 5. Determine class based on typical binary classification threshold
        # If your model output layout is different (e.g. softmax with 2 units), let me know
        if score > 0.5:
            label = "dog"
            confidence = score
        else:
            label = "cat"
            confidence = 1.0 - score
        
        return {
            "class": label,
            "confidence": confidence
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing image: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)