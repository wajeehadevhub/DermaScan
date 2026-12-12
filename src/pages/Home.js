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

export default Home;