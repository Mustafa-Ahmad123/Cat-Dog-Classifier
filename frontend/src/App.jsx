import { useState } from 'react';
import axios from 'axios';

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle image selection from file input
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setPrediction(null);
      setError(null);
    }
  };

  // Upload image to FastAPI backend
  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://localhost:8000/predict', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setPrediction(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.detail || "Failed to connect to classification server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-slate-800 rounded-2xl shadow-xl border border-slate-700 p-6 space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Cat vs. Dog Classifier
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Upload an image to identify the animal
          </p>
        </div>

        {/* Upload Zone */}
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-600 hover:border-indigo-500 rounded-xl p-4 transition-colors relative bg-slate-850 group">
          {previewUrl ? (
            <div className="relative w-full aspect-square rounded-lg overflow-hidden">
              <img 
                src={previewUrl} 
                alt="Preview" 
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <label 
              htmlFor="file-upload" 
              className="flex flex-col items-center justify-center py-8 w-full h-full cursor-pointer"
            >
              <svg className="w-10 h-10 text-slate-400 group-hover:text-indigo-400 transition-colors mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium text-slate-300">Click to browse image</span>
              <span className="text-xs text-slate-500 mt-1">PNG, JPG, JPEG up to 10MB</span>
            </label>
          )}
          <input 
            id="file-upload"
            type="file" 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileChange} 
          />
        </div>

        {/* Action Controls */}
        <div className="flex gap-3">
          {previewUrl && (
            <button
              onClick={() => {
                setSelectedFile(null);
                setPreviewUrl(null);
                setPrediction(null);
                setError(null);
              }}
              className="flex-1 py-2.5 px-4 bg-slate-700 hover:bg-slate-600 text-slate-200 text-sm font-medium rounded-lg transition-colors"
            >
              Clear
            </button>
          )}
          <button
            onClick={handleUpload}
            disabled={loading || !selectedFile}
            className="flex-[2] py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:opacity-50 text-white text-sm font-medium rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Analyzing...
              </>
            ) : "Classify Image"}
          </button>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="p-3 bg-red-900/40 border border-red-500/30 rounded-lg text-xs text-red-300">
            {error}
          </div>
        )}

        {/* Analysis Results Display */}
        {prediction && (
          <div className="mt-4 p-4 bg-slate-900/50 rounded-xl border border-slate-700/60 animate-fadeIn">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Analysis Results
            </h3>
            <div className="flex justify-between items-center">
              <div>
                <span className="text-lg font-bold text-white capitalize">
                  {prediction.class}
                </span>
                <p className="text-xs text-slate-400 mt-0.5">
                  Confidence Score
                </p>
              </div>
              <div className="text-right">
                <span className="text-xl font-extrabold text-indigo-400">
                  {(prediction.confidence * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            
            <div className="w-full bg-slate-700 rounded-full h-1.5 mt-3 overflow-hidden">
              <div 
                className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${prediction.confidence * 100}%` }}
              />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;