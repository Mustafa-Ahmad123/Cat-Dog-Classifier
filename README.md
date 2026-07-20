#Cat vs Dog Classifier

A full-stack image classification app that predicts whether an uploaded photo is a cat or a dog, using a Convolutional Neural Network trained with TensorFlow/Keras, served through a FastAPI backend, and displayed on a React frontend.

## Tech Stack

- Model Training: TensorFlow / Keras, trained on Kaggle (GPU-accelerated)
- Backend: FastAPI, Python
- Frontend: React (Vite)
- Other: Axios for API calls, PIL/NumPy for image preprocessing

## Features

- Upload an image via drag-and-drop or file picker
- CNN model predicts Cat or Dog
- Displays prediction confidence as a percentage
- Clean, responsive UI

## Project Structure


## Setup & Installation

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at `http://127.0.0.1:8000`. API docs available at `http://127.0.0.1:8000/docs`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## How It Works

1. User uploads an image through the React interface
2. Image is sent to the FastAPI `/predict` endpoint
3. Backend preprocesses the image and runs it through the trained CNN model
4. Prediction (Cat/Dog) and confidence score are returned and displayed

## Model Training

The CNN was trained on the Kaggle "Dogs vs Cats" dataset using GPU acceleration, with image preprocessing and augmentation applied before training.

## Author

**Mustafa Ahmad**
GitHub: [@Mustafa-Ahmad123](https://github.com/Mustafa-Ahmad123)
