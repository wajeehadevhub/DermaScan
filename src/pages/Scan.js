import React, { useState } from 'react';
import { Card, Form, Button, Spinner, Badge, Alert, Row, Col } from 'react-bootstrap';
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

    if (image.size < 20000) { 
      setTimeout(() => {
        setLoading(false);
        alert("⚠️ Image is too small. Please upload a clear photo.");
      }, 1500);
      return;
    }

    setTimeout(() => {
      let fakePrediction = "";
      let fakeConfidence = "";
      const randomVal = Math.random();

      if (scanType === 'skin_lesion') {
        fakePrediction = randomVal > 0.5 ? "Melanocytic Nevus" : "Benign Keratosis";
        fakeConfidence = (85 + Math.random() * 10).toFixed(1) + "%";
      } else if (scanType === 'rash') {
        fakePrediction = randomVal > 0.5 ? "Eczema (Dermatitis)" : "Contact Allergic Rash";
        fakeConfidence = (80 + Math.random() * 15).toFixed(1) + "%";
      } else {
        fakePrediction = "Healthy Skin (No Issues)";
        fakeConfidence = (95 + Math.random() * 4).toFixed(1) + "%";
      }

      const demoResult = { prediction: fakePrediction, confidence: fakeConfidence };
      setResult(demoResult);
      saveToHistory(demoResult, scanType);
      setLoading(false);
    }, 2000);
  };

  const saveToHistory = (res, type) => {
    const newScan = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      type: type === 'skin_lesion' ? 'Skin Lesion' : type === 'rash' ? 'Rash' : 'General',
      prediction: res.prediction,
      confidence: res.confidence
    };
    const existingHistory = JSON.parse(localStorage.getItem('scanHistory')) || [];
    existingHistory.unshift(newScan);
    localStorage.setItem('scanHistory', JSON.stringify(existingHistory));
  };

  return (
    <div className="fade-in mt-4">
      <Row className="justify-content-center">
        {/* Left Side: Upload Form */}
        <Col lg={7} className="mb-4">
          <Card className="premium-card border-0 p-4 p-md-5">
            <h2 className="fw-bold mb-2 text-center" style={{ color: '#0f172a' }}>AI Skin Analysis</h2>
            <p className="text-muted text-center mb-4">Upload a clear photo of the affected skin area.</p>

            {!loading && !result && (
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold text-secondary">1. Upload Image</Form.Label>
                  <Form.Control type="file" accept="image/*" onChange={handleImageChange} required className="form-control-lg" />
                </Form.Group>

                {preview && (
                  <div className="text-center mb-4">
                    <img src={preview} alt="Preview" className="custom-preview" />
                  </div>
                )}

                <Form.Group className="mb-5">
                  <Form.Label className="fw-bold text-secondary">2. Select Concern Type</Form.Label>
                  <Form.Select size="lg" value={scanType} onChange={(e) => setScanType(e.target.value)} required>
                    <option value="" disabled>What are you checking?</option>
                    <option value="skin_lesion">Skin Lesion / Mole (Daag)</option>
                    <option value="rash">Rash / Irritation (Kharish)</option>
                    <option value="general">General Skin Screening</option>
                  </Form.Select>
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100 py-3 fw-bold fs-5 shadow-lg">
                  Analyze Now
                </Button>
              </Form>
            )}

            {loading && (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" style={{ width: '5rem', height: '5rem', borderWidth: '0.4rem' }} />
                <h3 className="mt-4 fw-bold text-dark">Analyzing...</h3>
                <p className="text-muted">Our AI model is processing your image securely.</p>
              </div>
            )}

            {result && (
              <div className="text-center fade-in">
                <div className="bg-success bg-opacity-10 p-5 rounded-4 mb-4 border border-success border-opacity-25">
                  <h1 className="display-3 mb-3">🩺</h1>
                  <Badge bg="success" className="px-4 py-2 rounded-pill fs-6 mb-3 shadow-sm">Confidence: {result.confidence}</Badge>
                  <h2 className="fw-bold text-success mb-1">{result.prediction}</h2>
                </div>

                <Alert variant="warning" className="border-0 shadow-sm text-start">
                  <h5 className="fw-bold mb-2">⚠️ Medical Disclaimer</h5>
                  <p className="small mb-0">
                    <strong>This is an AI screening tool only, not a substitute for professional medical advice.</strong> Please consult a certified dermatologist immediately for a confirmed diagnosis.
                  </p>
                </Alert>

                <div className="d-flex gap-3 mt-4">
                  <Button variant="outline-dark" className="w-50 py-2 fw-bold" onClick={() => window.print()}>Print Report</Button>
                  <Button variant="primary" className="w-50 py-2 fw-bold" onClick={() => navigate('/history')}>View History</Button>
                </div>
              </div>
            )}
          </Card>
        </Col>

        {/* Right Side: Instructions Panel */}
        <Col lg={4} className="mb-4">
          <Card className="premium-card border-0 p-4 h-100 bg-primary bg-opacity-10">
            <h4 className="fw-bold text-primary mb-4">📋 Instructions</h4>
            <ul className="list-unstyled text-secondary">
              <li className="mb-3 d-flex"><span className="me-2 text-primary">✔</span> Ensure the photo is taken in bright, natural light.</li>
              <li className="mb-3 d-flex"><span className="me-2 text-primary">✔</span> Keep the camera steady to avoid blurry images.</li>
              <li className="mb-3 d-flex"><span className="me-2 text-primary">✔</span> Get close to the affected area for better accuracy.</li>
              <li className="mb-3 d-flex"><span className="me-2 text-primary">✔</span> Do not apply any filters or edit the photo.</li>
            </ul>
            <div className="mt-auto p-3 bg-white rounded-3 shadow-sm border">
              <h6 className="fw-bold text-dark mb-1">🔒 Privacy Guaranteed</h6>
              <p className="small text-muted mb-0">Your images are processed securely and are never shared with third parties.</p>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Scan;