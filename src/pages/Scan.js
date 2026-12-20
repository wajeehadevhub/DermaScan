import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Alert, Row, Col, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import {
  FiUploadCloud,
  FiCheck,
  FiAlertCircle,
  FiRefreshCw,
  FiPrinter,
  FiClock,
  FiSun,
  FiMaximize,
  FiCamera,
  FiX,
  FiThermometer,
  FiShield,
} from 'react-icons/fi';

const types = [
  { key: 'skin_lesion', title: 'Skin Lesion / Mole', sub: 'Daag, til ya naya nishan', icon: <FiAlertCircle /> },
  { key: 'rash', title: 'Rash / Irritation', sub: 'Kharish, laali ya allergy', icon: <FiThermometer /> },
  { key: 'general', title: 'General Screening', sub: 'Overall skin check', icon: <FiShield /> },
];

const guidance = {
  skin_lesion: [
    'Do not scratch or pick at the lesion.',
    'Protect the area from direct sunlight.',
    'Consult a doctor immediately if size or color changes rapidly.',
  ],
  rash: [
    'Avoid washing the area with harsh soaps.',
    'Do not scratch to prevent infection.',
    'Apply a mild moisturizer or a doctor-prescribed cream.',
  ],
  general: [
    'Wash your face twice daily with a mild cleanser.',
    'Drink plenty of water to keep your skin hydrated.',
    'Use sunscreen (SPF 30+) when going outside.',
  ],
};

const stages = [
  { at: 0, text: 'Uploading image...' },
  { at: 25, text: 'Detecting skin area...' },
  { at: 55, text: 'Running AI model...' },
  { at: 85, text: 'Preparing your report...' },
];

// Animated circular confidence meter
function ConfidenceRing({ value }) {
  const [shown, setShown] = useState(0);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const t = setTimeout(() => setShown(value), 150);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="ring-wrap">
      <svg width="160" height="160" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <circle className="ring-bg" cx="80" cy="80" r={radius} />
        <circle
          className="ring-fg"
          cx="80"
          cy="80"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - shown / 100)}
        />
      </svg>
      <div className="ring-text">
        <span className="fs-2 fw-bold gradient-text">{value.toFixed(1)}%</span>
        <small className="text-muted">Confidence</small>
      </div>
    </div>
  );
}

function Scan() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [scanType, setScanType] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [phase, setPhase] = useState('form'); // form | scanning | result
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const inputRef = useRef(null);
  const navigate = useNavigate();

  const currentStep = phase === 'result' ? 3 : file ? 2 : 1;

  const handleFile = (f) => {
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      setError('Please upload an image file (JPG or PNG).');
      return;
    }
    if (f.size < 20000) {
      setError('Image is too small. Please upload a clear, high quality photo.');
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      setError('Image is too large. Please upload a photo under 10 MB.');
      return;
    }
    setError('');
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const saveToHistory = (res, type) => {
    const newScan = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      type: type === 'skin_lesion' ? 'Skin Lesion' : type === 'rash' ? 'Rash' : 'General',
      prediction: res.prediction,
      confidence: res.confidence,
    };
    let existing = [];
    try {
      existing = JSON.parse(localStorage.getItem('scanHistory')) || [];
    } catch (err) {
      existing = [];
    }
    existing.unshift(newScan);
    localStorage.setItem('scanHistory', JSON.stringify(existing));
  };

  const finishScan = () => {
    // Demo prediction (replace with real model / backend later)
    const r = Math.random();
    let prediction = '';
    let conf = 0;

    if (scanType === 'skin_lesion') {
      prediction = r > 0.5 ? 'Melanocytic Nevus' : 'Benign Keratosis';
      conf = 85 + Math.random() * 10;
    } else if (scanType === 'rash') {
      prediction = r > 0.5 ? 'Eczema (Dermatitis)' : 'Contact Allergic Rash';
      conf = 80 + Math.random() * 15;
    } else {
      prediction = 'Healthy Skin (No Issues)';
      conf = 95 + Math.random() * 4;
    }

    const res = { prediction, confidence: conf.toFixed(1) + '%', value: conf };
    setResult(res);
    saveToHistory(res, scanType);
    setPhase('result');
  };

  const startScan = () => {
    if (!file) {
      setError('Please upload a photo first.');
      return;
    }
    if (!scanType) {
      setError('Please select what you are checking.');
      return;
    }
    setError('');
    setProgress(0);
    setPhase('scanning');
  };

  // Scanning progress animation
  useEffect(() => {
    if (phase !== 'scanning') return undefined;
    let p = 0;
    const id = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        finishScan();
      }
    }, 60);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const resetScan = () => {
    removeFile();
    setScanType('');
    setResult(null);
    setProgress(0);
    setError('');
    setPhase('form');
  };

  const stageText = [...stages].reverse().find((s) => progress >= s.at).text;

  return (
    <div className="fade-in">
      <div className="text-center mb-4">
        <h2 className="fw-bold display-6">
          AI <span className="gradient-text">Skin Analysis</span>
        </h2>
        <p className="text-muted mb-0">Upload a clear photo and get an instant screening.</p>
      </div>

      {/* ---------- Stepper ---------- */}
      <div className="stepper">
        {['Upload', 'Select Type', 'Result'].map((label, i) => {
          const n = i + 1;
          const state = n < currentStep ? 'done' : n === currentStep ? 'active' : '';
          return (
            <React.Fragment key={label}>
              <div className={`step-item ${state}`}>
                <span className="step-dot">{state === 'done' ? <FiCheck /> : n}</span>
                <span className="step-label">{label}</span>
              </div>
              {i < 2 && <span className={`step-line ${n < currentStep ? 'done' : ''}`} />}
            </React.Fragment>
          );
        })}
      </div>

      <Row className="g-4 justify-content-center">
        {/* ---------- Main card ---------- */}
        <Col xs={12} lg={8}>
          <Card className="border-0 p-3 p-md-4">
            {error && (
              <Alert variant="danger" dismissible onClose={() => setError('')} className="border-0 shadow-sm">
                <FiAlertCircle className="me-2" />
                {error}
              </Alert>
            )}

            {/* ----- FORM ----- */}
            {phase === 'form' && (
              <>
                <h5 className="fw-bold mb-3">1. Upload Image</h5>

                {!preview ? (
                  <div
                    className={`dropzone mb-4 ${dragOver ? 'over' : ''}`}
                    onClick={() => inputRef.current.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                  >
                    <div className="dropzone-icon">
                      <FiUploadCloud />
                    </div>
                    <h5 className="fw-bold mb-1">Drag &amp; drop your photo here</h5>
                    <p className="text-muted mb-3">or click to browse from your device</p>
                    <Button variant="primary" className="px-4" onClick={(e) => e.stopPropagation() || inputRef.current.click()}>
                      Choose Photo
                    </Button>
                    <div className="small text-muted mt-3">JPG or PNG, up to 10 MB</div>
                  </div>
                ) : (
                  <div className="preview-wrap mb-4">
                    <img src={preview} alt="Preview" />
                    <button type="button" className="preview-remove" onClick={removeFile} aria-label="Remove photo">
                      <FiX />
                    </button>
                  </div>
                )}

                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleFile(e.target.files[0])}
                />

                <h5 className="fw-bold mb-3">2. What are you checking?</h5>
                <Row className="g-3 mb-4">
                  {types.map((t) => (
                    <Col xs={12} sm={4} key={t.key}>
                      <button
                        type="button"
                        className={`type-card ${scanType === t.key ? 'selected' : ''}`}
                        onClick={() => setScanType(t.key)}
                      >
                        <div className="type-icon">{t.icon}</div>
                        <div className="fw-bold">{t.title}</div>
                        <small className="text-muted">{t.sub}</small>
                      </button>
                    </Col>
                  ))}
                </Row>

                <div className="d-grid">
                  <Button variant="primary" size="lg" className="py-3" onClick={startScan}>
                    Analyze Now
                  </Button>
                </div>
              </>
            )}

            {/* ----- SCANNING ----- */}
            {phase === 'scanning' && (
              <div className="text-center py-3">
                <div className="preview-wrap mb-4 mx-auto" style={{ maxWidth: '420px' }}>
                  <img src={preview} alt="Scanning" />
                  <div className="scanning-overlay">
                    <span className="scan-line" />
                  </div>
                </div>
                <h4 className="fw-bold mb-1">{stageText}</h4>
                <p className="text-muted mb-3">Please wait, this takes a few seconds.</p>
                <div className="progress mx-auto" style={{ height: '14px', maxWidth: '420px' }}>
                  <div className="progress-bar" style={{ width: `${progress}%` }} />
                </div>
                <div className="fw-bold mt-2 gradient-text fs-4">{progress}%</div>
              </div>
            )}

            {/* ----- RESULT ----- */}
            {phase === 'result' && result && (
              <div className="text-center fade-in">
                <ConfidenceRing value={result.value} />
                <Badge bg="success" className="px-3 py-2 rounded-pill my-3">
                  <FiCheck className="me-1" /> Analysis Complete
                </Badge>
                <h2 className="fw-bold gradient-text mb-1">{result.prediction}</h2>
                <p className="text-muted mb-4">Based on the uploaded image (demo prediction).</p>

                <Card className="border-0 text-start mb-4">
                  <Card.Body>
                    <h5 className="fw-bold mb-3">First-Aid &amp; Guidance</h5>
                    <ul className="mb-0">
                      {guidance[scanType].map((tip, i) => (
                        <li key={i} className="mb-2">{tip}</li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>

                <Alert variant="warning" className="border-0 shadow-sm text-start">
                  <h6 className="fw-bold mb-2">Medical Disclaimer</h6>
                  <p className="small mb-0">
                    <strong>This is an AI screening tool only, not a substitute for professional medical advice.</strong>{' '}
                    Please consult a certified dermatologist for a confirmed diagnosis.
                  </p>
                </Alert>

                <Row className="g-2 mt-3">
                  <Col xs={12} sm={4}>
                    <Button variant="outline-primary" className="w-100" onClick={resetScan}>
                      <FiRefreshCw className="me-2" />
                      Scan Again
                    </Button>
                  </Col>
                  <Col xs={12} sm={4}>
                    <Button variant="outline-dark" className="w-100" onClick={() => window.print()}>
                      <FiPrinter className="me-2" />
                      Print Report
                    </Button>
                  </Col>
                  <Col xs={12} sm={4}>
                    <Button variant="primary" className="w-100" onClick={() => navigate('/history')}>
                      <FiClock className="me-2" />
                      View History
                    </Button>
                  </Col>
                </Row>
              </div>
            )}
          </Card>
        </Col>

        {/* ---------- Tips panel ---------- */}
        <Col xs={12} lg={4}>
          <Card className="border-0 p-4 h-100">
            <h5 className="fw-bold mb-4">Photo Tips</h5>
            <div className="d-flex align-items-start mb-3">
              <span className="icon-box me-3" style={{ width: 46, height: 46, fontSize: '1.2rem', borderRadius: 14 }}>
                <FiSun />
              </span>
              <div>
                <div className="fw-semibold">Good lighting</div>
                <small className="text-muted">Take the photo in bright, natural light.</small>
              </div>
            </div>
            <div className="d-flex align-items-start mb-3">
              <span className="icon-box warm me-3" style={{ width: 46, height: 46, fontSize: '1.2rem', borderRadius: 14 }}>
                <FiMaximize />
              </span>
              <div>
                <div className="fw-semibold">Get close</div>
                <small className="text-muted">Fill the frame with the affected area.</small>
              </div>
            </div>
            <div className="d-flex align-items-start mb-4">
              <span className="icon-box me-3" style={{ width: 46, height: 46, fontSize: '1.2rem', borderRadius: 14 }}>
                <FiCamera />
              </span>
              <div>
                <div className="fw-semibold">Keep it steady</div>
                <small className="text-muted">No blur and no filters or edits.</small>
              </div>
            </div>
            <div className="p-3 rounded-4 bg-white bg-opacity-50 mt-auto">
              <div className="fw-bold mb-1">
                <FiShield className="me-2 text-primary" />
                Privacy
              </div>
              <small className="text-muted">
                Your image stays in your browser and is not shared with third parties.
              </small>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Scan;