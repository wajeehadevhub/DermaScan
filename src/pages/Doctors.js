<<<<<<< HEAD
import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';

function Doctors() {
  return (
    <div className="fade-in mt-4">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5" style={{ color: '#0f172a' }}>Consult a Specialist</h2>
        <p className="text-muted lead">Book appointments with top certified dermatologists.</p>
      </div>

      <Row className="justify-content-center mb-5">
        {/* Free Plan */}
        <Col md={8} lg={5} className="mb-4">
          <Card className="premium-card border-0 h-100 text-center p-4">
            <Card.Body>
              <h4 className="fw-bold mb-3 text-secondary">Standard</h4>
              <h1 className="display-4 fw-bold text-dark mb-3">Free</h1>
              <p className="text-muted mb-4">Essential skin care features for everyone.</p>
              <ul className="list-unstyled text-start mb-5 text-secondary">
                <li className="mb-3"><span className="text-success me-2">✔</span> Unlimited AI Skin Scans</li>
                <li className="mb-3"><span className="text-success me-2">✔</span> Basic First Aid Guidance</li>
                <li className="mb-3"><span className="text-success me-2">✔</span> Save Scan History (Local)</li>
                <li className="mb-3 text-muted"><span className="text-danger me-2">✖</span> Video Consultation</li>
                <li className="mb-3 text-muted"><span className="text-danger me-2">✖</span> Prescription Downloads</li>
              </ul>
              <Button variant="outline-dark" className="w-100 rounded-pill py-2 mt-auto fw-bold">Current Plan</Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Pro Plan (Golden Feature) */}
        <Col md={8} lg={5} className="mb-4">
          <Card 
            className="border-0 h-100 text-center p-4 position-relative shadow-lg rounded-4" 
            style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)', color: 'white' }}
          >
            <Badge bg="warning" text="dark" className="position-absolute top-0 start-50 translate-middle px-4 py-2 rounded-pill shadow fs-6">
              ⭐ Premium Feature
            </Badge>
            
            <Card.Body className="mt-3">
              <h4 className="fw-bold mb-3 text-white">Pro Care</h4>
              <h1 className="display-4 fw-bold text-white mb-3">Rs. 1,500<span className="fs-6 fw-normal">/mo</span></h1>
              <p className="text-white-50 mb-4">Complete medical support and priority access.</p>
              
              <ul className="list-unstyled text-start mb-5 text-white">
                <li className="mb-3"><span className="me-2">✔</span> Everything in Standard</li>
                <li className="mb-3"><span className="me-2">✔</span> Direct Video Consultation</li>
                <li className="mb-3"><span className="me-2">✔</span> Prescription PDF Download</li>
                <li className="mb-3"><span className="me-2">✔</span> Priority Doctor Support</li>
                <li className="mb-3"><span className="me-2">✔</span> Detailed AI Reports</li>
              </ul>
              
              <Button variant="light" className="w-100 rounded-pill py-2 mt-auto fw-bold text-primary shadow-sm">Upgrade to Pro</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <h3 className="fw-bold text-center mb-4 mt-5" style={{ color: '#0f172a' }}>Top Rated Dermatologists</h3>
      <Row className="justify-content-center">
        <Col md={5} className="mb-4">
          <Card className="premium-card border-0 p-4 d-flex flex-row align-items-center">
            <div className="bg-primary bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center me-4" style={{ width: '80px', height: '80px', flexShrink: 0 }}>
               <span className="fs-1">👩‍⚕️</span>
            </div>
            <div>
              <h5 className="fw-bold mb-1">Dr. Ayesha Khan</h5>
              <p className="text-muted small mb-2">Dermatologist (10+ Yrs Exp)</p>
              <Button variant="primary" size="sm" className="rounded-pill px-4">Book Appointment</Button>
            </div>
          </Card>
        </Col>
        <Col md={5} className="mb-4">
          <Card className="premium-card border-0 p-4 d-flex flex-row align-items-center">
            <div className="bg-primary bg-opacity-10 rounded-circle d-flex justify-content-center align-items-center me-4" style={{ width: '80px', height: '80px', flexShrink: 0 }}>
               <span className="fs-1">👨‍⚕️</span>
            </div>
            <div>
              <h5 className="fw-bold mb-1">Dr. Ahmed Ali</h5>
              <p className="text-muted small mb-2">Skin Specialist (8+ Yrs Exp)</p>
              <Button variant="primary" size="sm" className="rounded-pill px-4">Book Appointment</Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

=======
import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';

function Doctors() {
  return (
    <Container className="mt-4 fade-in">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-dark">👨‍⚕️ Consult a Specialist</h2>
        <p className="text-muted">Book an appointment with our certified dermatologists.</p>
      </div>

      <Row className="justify-content-center">
        <Col md={8} lg={5} className="mb-4">
          <Card className="shadow-sm border-0 rounded-4 h-100">
            <Card.Body className="p-5 text-center">
              <h4 className="fw-bold text-dark mb-3">Free Plan</h4>
              <h2 className="display-5 fw-bold text-primary mb-3">Rs. 0</h2>
              <p className="text-muted small mb-4">For basic skin care advice.</p>
              
              <ul className="list-unstyled text-start mb-5">
                <li className="mb-2">✅ AI Skin Scan (Unlimited)</li>
                <li className="mb-2">✅ First Aid & Tips Access</li>
                <li className="mb-2">✅ Basic History Save</li>
                <li className="mb-2 text-muted">❌ Video Consultation</li>
                <li className="mb-2 text-muted">❌ Prescription Download</li>
              </ul>
              
              <Button variant="outline-primary" className="w-100 rounded-pill py-2 fw-bold">Current Plan</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8} lg={5} className="mb-4">
          <Card className="shadow-lg border-0 rounded-4 h-100 bg-primary text-white">
            <Card.Body className="p-5 text-center position-relative">
              <Badge bg="warning" text="dark" className="position-absolute top-0 start-50 translate-middle px-3 py-2 rounded-pill shadow">
                ⭐ Golden Feature
              </Badge>
              <h4 className="fw-bold mb-3 mt-2">Pro Plan</h4>
              <h2 className="display-5 fw-bold mb-3">Rs. 1,500<span className="fs-6 fw-normal">/mo</span></h2>
              <p className="text-white-50 small mb-4">Premium skin care and expert advice.</p>
              
              <ul className="list-unstyled text-start mb-5">
                <li className="mb-2">✅ Everything in Free Plan</li>
                <li className="mb-2">✅ Direct Video Consultation</li>
                <li className="mb-2">✅ Prescription PDF Download</li>
                <li className="mb-2">✅ Priority Doctor Support</li>
                <li className="mb-2">✅ Detailed AI Report</li>
              </ul>
              
              <Button variant="light" className="w-100 rounded-pill py-2 fw-bold text-primary">Upgrade to Pro</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <h4 className="fw-bold text-center mt-5 mb-4">Available Dermatologists</h4>
      <Row className="justify-content-center">
        <Col md={4} className="mb-3">
          <Card className="border-0 shadow-sm text-center p-3 rounded-4">
            <div className="fs-1 mb-2">👩‍⚕️</div>
            <h6 className="fw-bold mb-1">Dr. Ayesha Khan</h6>
            <p className="text-muted small mb-2">Dermatologist (10+ Yrs Exp)</p>
            <Button variant="outline-primary" size="sm" className="rounded-pill px-4">Book Appointment</Button>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="border-0 shadow-sm text-center p-3 rounded-4">
            <div className="fs-1 mb-2">👨‍⚕️</div>
            <h6 className="fw-bold mb-1">Dr. Ahmed Ali</h6>
            <p className="text-muted small mb-2">Skin Specialist (8+ Yrs Exp)</p>
            <Button variant="outline-primary" size="sm" className="rounded-pill px-4">Book Appointment</Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

>>>>>>> 3e5ae50514364522421f7a3ebc59e55eb878a717
export default Doctors;