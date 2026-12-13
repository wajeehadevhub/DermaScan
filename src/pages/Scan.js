<<<<<<< HEAD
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

=======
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

>>>>>>> 3e5ae50514364522421f7a3ebc59e55eb878a717
export default Scan;