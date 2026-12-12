import React, { useState } from 'react';
import axios from 'axios';
import { Card, Form, Button, Spinner, Badge, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Scan() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [scanType, setScanType] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image || !scanType) return alert("Please select an image and scan type!");

    setLoading(true);
    setResult(null);

    // Dummy API Call (Replace with real backend URL later)
    setTimeout(() => {
      const demoResult = { prediction: "Benign (Normal)", confidence: "95%" };
      setResult(demoResult);
      saveToHistory(demoResult, scanType);
      setLoading(false);
    }, 2000);
  };

  const saveToHistory = (res, type) => {
    const newScan = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      type: type === 'skin_lesion' ? 'Skin Lesion' : type === 'rash' ? 'Rash' : 'General Screening',
      prediction: res.prediction,
      confidence: res.confidence
    };
    const existingHistory = JSON.parse(localStorage.getItem('scanHistory')) || [];
    existingHistory.unshift(newScan);
    localStorage.setItem('scanHistory', JSON.stringify(existingHistory));
  };

  return (
    <div className="d-flex justify-content-center mt-4 fade-in">
      <Card className="shadow-lg border-0 rounded-4" style={{ width: '100%', maxWidth: '550px' }}>
        <Card.Body className="p-4 p-md-5">
          <h3 className="text-center mb-2 text-primary fw-bold">🔬 New Skin Scan</h3>
          <p className="text-center text-muted mb-4">Upload a clear photo of your skin concern.</p>

          {!loading && !result && (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Upload Image</Form.Label>
                <Form.Control type="file" accept="image/*" onChange={handleImageChange} required />
              </Form.Group>

              {preview && (
                <div className="text-center mb-3">
                  <img src={preview} alt="Preview" className="img-fluid rounded shadow-sm custom-preview" />
                </div>
              )}

              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Scan Type</Form.Label>
                <Form.Select value={scanType} onChange={(e) => setScanType(e.target.value)} required>
                  <option value="" disabled>Select an option...</option>
                  <option value="skin_lesion">Skin Lesion</option>
                  <option value="rash">Rash / Irritation</option>
                  <option value="general">General Screening</option>
                </Form.Select>
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100 py-2 fw-bold rounded-3 shadow-sm">
                Analyze Image Now
              </Button>
            </Form>
          )}

          {loading && (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" style={{ width: '4rem', height: '4rem' }} />
              <h5 className="mt-4 fw-bold text-dark">Analyzing Image...</h5>
              <p className="text-muted small">Our AI model is reviewing your skin. Please wait...</p>
            </div>
          )}

          {result && (
            <div className="text-center fade-in">
              <div className="bg-success bg-opacity-10 p-4 rounded-4 mb-4">
                <h1 className="display-4">🩺</h1>
                <h4 className="fw-bold text-success mb-2">Analysis Complete</h4>
                <Badge bg="success" className="px-3 py-2 rounded-pill fs-6 mb-3">
                  Confidence: {result.confidence}
                </Badge>
                <h3 className="fw-bold text-dark mb-1">{result.prediction}</h3>
                <p className="text-muted small">Based on the uploaded image.</p>
              </div>

              <div className="text-start mb-4">
                <h5 className="fw-bold mb-3">📋 First-Aid & Guidance</h5>
                
                {scanType === 'skin_lesion' && (
                  <div className="alert alert-info border-0 shadow-sm">
                    <h6 className="fw-bold text-dark">Recommended Actions:</h6>
                    <ul className="mb-0 small">
                      <li>Do not scratch or pick at the lesion.</li>
                      <li>Protect the area from direct sunlight.</li>
                      <li>Consult a doctor immediately if the size or color changes rapidly.</li>
                    </ul>
                  </div>
                )}

                {scanType === 'rash' && (
                  <div className="alert alert-info border-0 shadow-sm">
                    <h6 className="fw-bold text-dark">Recommended Actions:</h6>
                    <ul className="mb-0 small">
                      <li>Avoid washing the area with harsh soaps.</li>
                      <li>Do not scratch to prevent infection.</li>
                      <li>Apply a mild moisturizer or prescribed cream.</li>
                    </ul>
                  </div>
                )}

                {scanType === 'general' && (
                  <div className="alert alert-info border-0 shadow-sm">
                    <h6 className="fw-bold text-dark">Recommended Actions:</h6>
                    <ul className="mb-0 small">
                      <li>Keep your skin clean and wash your face twice daily.</li>
                      <li>Drink plenty of water to keep your skin hydrated.</li>
                    </ul>
                  </div>
                )}
              </div>

              <Alert variant="warning" className="border-0 shadow-sm text-start">
                <h6 className="fw-bold mb-2">⚠️ Important Medical Disclaimer</h6>
                <p className="small mb-0">
                  <strong>This is an AI screening tool only, not a substitute for professional medical advice.</strong> 
                  If you are experiencing pain, discomfort, or uncertainty, <em>please consult a certified dermatologist immediately</em>. Relying solely on this tool for medical decisions can be dangerous.
                </p>
              </Alert>

              <div className="d-flex gap-2 mt-4">
                <Button variant="outline-primary" className="w-50" onClick={() => window.print()}>Print Report</Button>
                <Button variant="primary" className="w-50" onClick={() => navigate('/history')}>View History</Button>
              </div>
            </div>
          )}

        </Card.Body>
      </Card>
    </div>
  );
}

export default Scan;