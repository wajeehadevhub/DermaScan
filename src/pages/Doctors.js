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

export default Doctors;