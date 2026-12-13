import React from 'react';
import { Row, Col, Card, Accordion } from 'react-bootstrap';

function FirstAid() {
  return (
    <div className="fade-in mt-4">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5" style={{ color: '#0f172a' }}>First Aid & Injury Prevention</h2>
        <p className="text-muted lead">Learn essential tips to prevent injuries and provide immediate first aid.</p>
      </div>

      <Row>
        {/* Prevention Section */}
        <Col lg={6} className="mb-4">
          <Card className="premium-card border-0 h-100 p-4">
            <h3 className="fw-bold text-primary mb-4 d-flex align-items-center">
              <span className="me-3 fs-2">🛡️</span> Basic Prevention Tips
            </h3>
            <ul className="list-unstyled">
              <li className="mb-4 d-flex align-items-start">
                <span className="fs-3 me-3">🧴</span>
                <div>
                  <h5 className="fw-bold mb-1">Always Apply Sunscreen</h5>
                  <p className="text-muted small mb-0">Apply SPF 30+ sunscreen before going outside to protect your skin from harmful UV rays and premature aging.</p>
                </div>
              </li>
              <li className="mb-4 d-flex align-items-start">
                <span className="fs-3 me-3">🧼</span>
                <div>
                  <h5 className="fw-bold mb-1">Maintain Skin Hygiene</h5>
                  <p className="text-muted small mb-0">Bathe daily and wash your hands regularly to prevent skin infections and allergic reactions.</p>
                </div>
              </li>
              <li className="mb-4 d-flex align-items-start">
                <span className="fs-3 me-3">💧</span>
                <div>
                  <h5 className="fw-bold mb-1">Stay Hydrated</h5>
                  <p className="text-muted small mb-0">Drink plenty of water daily to keep your skin hydrated, maintain elasticity, and flush out toxins.</p>
                </div>
              </li>
            </ul>
          </Card>
        </Col>

        {/* First Aid Accordion Section */}
        <Col lg={6} className="mb-4">
          <Card className="premium-card border-0 h-100 p-4">
            <h3 className="fw-bold text-danger mb-4 d-flex align-items-center">
              <span className="me-3 fs-2">🩹</span> Emergency First Aid
            </h3>
            <Accordion flush>
              <Accordion.Item eventKey="0" className="mb-3 border rounded-3 shadow-sm overflow-hidden">
                <Accordion.Header className="fw-bold">Treating Minor Burns</Accordion.Header>
                <Accordion.Body className="text-muted small">
                  Immediately cool the burn with cold running water for 10-15 minutes. Do not apply ice directly to the skin. Consult a doctor before applying any ointments or creams.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1" className="mb-3 border rounded-3 shadow-sm overflow-hidden">
                <Accordion.Header className="fw-bold">Cuts & Bleeding</Accordion.Header>
                <Accordion.Body className="text-muted small">
                  Apply firm pressure with a clean cloth to stop the bleeding. Wash the wound gently with clean water and apply an antiseptic. Seek immediate medical help for deep or gaping cuts.
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="2" className="mb-3 border rounded-3 shadow-sm overflow-hidden">
                <Accordion.Header className="fw-bold">Rashes & Allergies</Accordion.Header>
                <Accordion.Body className="text-muted small">
                  Avoid scratching to prevent infection. Wash the area with mild soap and pat dry. If you experience difficulty breathing or facial swelling, seek emergency medical care immediately.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default FirstAid;