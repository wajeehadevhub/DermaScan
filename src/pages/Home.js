<<<<<<< HEAD
import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Container, Row, Col, Card } from 'react-bootstrap';

function Home() {
  return (
    <div className="fade-in">
      <Row className="align-items-center py-5 mt-4">
        {/* Left Side Text */}
        <Col lg={6} className="mb-5 mb-lg-0">
          <span className="badge bg-primary bg-opacity-10 text-primary mb-3 px-3 py-2 rounded-pill fw-bold">
            ✨ Advanced AI Dermatology
          </span>
          <h1 className="display-3 fw-bold mb-4" style={{ lineHeight: '1.2', color: '#0f172a' }}>
            Your Skin Health,<br />
            <span style={{ color: '#0ea5e9' }}>Analyzed Instantly.</span>
          </h1>
          <p className="lead text-muted mb-5" style={{ fontSize: '1.1rem' }}>
            Upload a photo of your skin concern and get an instant, offline AI analysis. 
            Our advanced model detects lesions and rashes with high accuracy, completely securely.
          </p>
          <div className="d-flex gap-3">
            <Link to="/scan">
              <Button variant="primary" size="lg">Start Free Scan</Button>
            </Link>
            <Link to="/doctors">
              <Button variant="outline-dark" size="lg" className="rounded-pill px-4">Consult Doctor</Button>
            </Link>
          </div>
        </Col>

        {/* Right Side Image/Graphic (Doctor/Medical stock image) */}
        <Col lg={6} className="text-center position-relative">
          <div className="position-absolute top-50 start-50 translate-middle bg-primary bg-opacity-10 rounded-circle" style={{ width: '400px', height: '400px', zIndex: -1, filter: 'blur(40px)' }}></div>
          <img 
            src="https://img.freepik.com/free-vector/doctor-character-background_1270-84.jpg?w=740&t=st=1702400000~exp=1702400600~hmac=12345" 
            alt="Dermatology AI" 
            className="img-fluid rounded-4 shadow-lg border border-white border-4"
            style={{ maxHeight: '450px', objectFit: 'cover' }}
          />
        </Col>
      </Row>

      {/* Trust / Stats Section */}
      <Row className="text-center py-5 mt-5 bg-white rounded-5 shadow-sm border border-light">
        <Col md={3} className="mb-3 mb-md-0">
          <h2 className="fw-bold text-primary mb-1">99%</h2>
          <p className="text-muted small mb-0">AI Accuracy</p>
        </Col>
        <Col md={3} className="mb-3 mb-md-0">
          <h2 className="fw-bold text-primary mb-1">10K+</h2>
          <p className="text-muted small mb-0">Scans Completed</p>
        </Col>
        <Col md={3} className="mb-3 mb-md-0">
          <h2 className="fw-bold text-primary mb-1">100%</h2>
          <p className="text-muted small mb-0">Private & Offline</p>
        </Col>
        <Col md={3}>
          <h2 className="fw-bold text-primary mb-1">24/7</h2>
          <p className="text-muted small mb-0">Instant Results</p>
        </Col>
      </Row>

      {/* Features Section */}
      <div className="mt-5 pt-4">
        <h2 className="text-center fw-bold mb-5" style={{ color: '#0f172a' }}>Why Choose DermaScan?</h2>
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 premium-card p-4 text-center border-0">
              <div className="display-4 mb-3">🔒</div>
              <h5 className="fw-bold">Privacy First</h5>
              <p className="text-muted small">Your images are processed directly on your device. Nothing is uploaded to external servers.</p>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 premium-card p-4 text-center border-0">
              <div className="display-4 mb-3">⚡</div>
              <h5 className="fw-bold">Lightning Fast</h5>
              <p className="text-muted small">Get medical-grade AI analysis in less than 3 seconds without waiting in queues.</p>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 premium-card p-4 text-center border-0">
              <div className="display-4 mb-3">🩺</div>
              <h5 className="fw-bold">Expert Guidance</h5>
              <p className="text-muted small">Not just results. Get actionable first-aid advice and direct connections to dermatologists.</p>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

=======
import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Container, Row, Col, Card } from 'react-bootstrap';

function Home() {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <div className="text-center py-5 mt-4">
        <span className="badge bg-primary bg-opacity-10 text-primary mb-3 px-4 py-2 rounded-pill fw-bold shadow-sm">
          ✨ AI-Powered Offline Skin Analysis
        </span>
        <h1 className="display-3 fw-bold mb-3" style={{ color: '#1e293b' }}>
          Check Your Skin <br className="d-none d-md-block" />
          <span style={{ color: '#0ea5e9' }}>Instantly.</span>
        </h1>
        <p className="lead text-muted mb-5 mx-auto" style={{ maxWidth: '700px' }}>
          Upload a photo of your skin concern and get an instant, offline AI analysis. 
          Your privacy is our priority – your images never leave your device.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/scan">
            <Button variant="primary" size="lg" className="px-5 shadow-lg rounded-pill fw-bold">Start Free Scan</Button>
          </Link>
          <Link to="/history">
            <Button variant="outline-dark" size="lg" className="px-5 rounded-pill fw-bold">View Past Scans</Button>
          </Link>
        </div>
      </div>

      {/* How it works Section */}
      <div className="mt-5 pt-5">
        <h3 className="text-center fw-bold mb-5 text-dark">How DermaScan Works</h3>
        <Row className="text-center">
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 feature-card p-4">
              <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex justify-content-center align-items-center mb-3 mx-auto" style={{ width: '70px', height: '70px' }}>
                <span className="fs-2">📸</span>
              </div>
              <h5 className="fw-bold">1. Upload Image</h5>
              <p className="text-muted small mb-0">Upload a clear photo of your skin concern.</p>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 feature-card p-4">
              <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex justify-content-center align-items-center mb-3 mx-auto" style={{ width: '70px', height: '70px' }}>
                <span className="fs-2">🤖</span>
              </div>
              <h5 className="fw-bold">2. AI Analysis</h5>
              <p className="text-muted small mb-0">Our offline AI model analyzes the image instantly.</p>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 feature-card p-4">
              <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex justify-content-center align-items-center mb-3 mx-auto" style={{ width: '70px', height: '70px' }}>
                <span className="fs-2">📋</span>
              </div>
              <h5 className="fw-bold">3. Get Results</h5>
              <p className="text-muted small mb-0">Receive immediate results and first-aid guidance.</p>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

>>>>>>> 3e5ae50514364522421f7a3ebc59e55eb878a717
export default Home;