import React from 'react';
import { Container, Row, Col, Card, Accordion } from 'react-bootstrap';

function FirstAid() {
  return (
    <Container className="mt-4 fade-in">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-dark">🚑 First Aid & Injury Prevention</h2>
        <p className="text-muted">Learn how to prevent injuries and provide immediate first aid.</p>
      </div>

      <Row>
        <Col md={6} className="mb-4">
          <Card className="h-100 shadow-sm border-0 rounded-4">
            <Card.Body className="p-4">
              <h4 className="fw-bold text-primary mb-4">🛡️ Basic Prevention Tips</h4>
              <ul className="list-unstyled">
                <li className="mb-3 d-flex align-items-start">
                  <span className="fs-4 me-3">🧴</span>
                  <div>
                    <h6 className="fw-bold mb-1">Always Apply Sunscreen</h6>
                    <p className="text-muted small mb-0">Apply SPF 30+ sunscreen before going outside to protect against skin cancer and premature aging.</p>
                  </div>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <span className="fs-4 me-3">🧼</span>
                  <div>
                    <h6 className="fw-bold mb-1">Maintain Skin Hygiene</h6>
                    <p className="text-muted small mb-0">Bathe daily and wash your hands regularly to prevent infections and wounds.</p>
                  </div>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <span className="fs-4 me-3">💧</span>
                  <div>
                    <h6 className="fw-bold mb-1">Stay Hydrated</h6>
                    <p className="text-muted small mb-0">Drink at least 8 glasses of water daily to keep your skin hydrated and maintain elasticity.</p>
                  </div>
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6} className="mb-4">
          <Card className="h-100 shadow-sm border-0 rounded-4">
            <Card.Body className="p-4">
              <h4 className="fw-bold text-danger mb-4">🩹 Emergency First Aid</h4>
              <Accordion flush>
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Burns</Accordion.Header>
                  <Accordion.Body className="text-muted small">
                    Immediately cool the burn with cold running water for 10-15 minutes. Do not apply ice directly. Consult a doctor before applying any creams.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Cuts & Bleeding</Accordion.Header>
                  <Accordion.Body className="text-muted small">
                    Apply pressure with a clean cloth to stop the bleeding. Wash the wound with clean water and apply an antiseptic. Seek immediate medical help for deep cuts.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>Rashes & Allergies</Accordion.Header>
                  <Accordion.Body className="text-muted small">
                    Avoid scratching. Wash the area with mild soap and pat dry with a soft cloth. If you experience difficulty breathing, it is an emergency—seek medical help immediately.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default FirstAid;