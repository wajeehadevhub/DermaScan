import React, { useState } from 'react';
import { Row, Col, Card, Button, Badge, Modal, Form } from 'react-bootstrap';
import {
  FiCheck,
  FiX,
  FiStar,
  FiVideo,
  FiFileText,
  FiAward,
  FiCalendar,
  FiClock,
  FiUser,
} from 'react-icons/fi';
import { Reveal } from '../components/Effects';

const doctors = [
  { id: 1, name: 'Dr. Ayesha Khan', role: 'Dermatologist', exp: '10+ Yrs Exp', icon: '👩‍⚕️' },
  { id: 2, name: 'Dr. Ahmed Ali', role: 'Skin Specialist', exp: '8+ Yrs Exp', icon: '👨‍⚕️' },
];

const slots = ['10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '7:00 PM'];

const freeFeatures = [
  { text: 'Unlimited AI Skin Scans', included: true },
  { text: 'Basic First Aid Guidance', included: true },
  { text: 'Save Scan History (Local)', included: true },
  { text: 'Video Consultation', included: false },
  { text: 'Prescription Downloads', included: false },
];

const proFeatures = [
  'Everything in Standard',
  'Direct Video Consultation',
  'Prescription PDF Download',
  'Priority Doctor Support',
  'Detailed AI Reports',
];

function Doctors() {
  const [yearly, setYearly] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [doctor, setDoctor] = useState(null);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [formError, setFormError] = useState('');
  const [booked, setBooked] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const openBooking = (d) => {
    setDoctor(d);
    setName('');
    setDate('');
    setSlot('');
    setFormError('');
    setBooked(false);
    setShowModal(true);
  };

  const confirmBooking = (e) => {
    e.preventDefault();
    if (!name.trim() || !date || !slot) {
      setFormError('Please enter your name, pick a date and a time slot.');
      return;
    }
    setFormError('');
    setBooked(true);
  };

  return (
    <div className="fade-in">
      {/* ---------- Header ---------- */}
      <div className="text-center mb-5">
        <h2 className="fw-bold display-6">
          Consult a <span className="gradient-text">Specialist</span>
        </h2>
        <p className="text-muted lead mb-0">Book appointments with certified dermatologists.</p>
      </div>

      {/* ---------- Billing toggle ---------- */}
      <div className="d-flex justify-content-center align-items-center gap-3 mb-4">
        <span className={`fw-semibold ${!yearly ? 'text-dark' : 'text-muted'}`}>Monthly</span>
        <Form.Check
          type="switch"
          id="billing-switch"
          checked={yearly}
          onChange={(e) => setYearly(e.target.checked)}
          className="fs-4 mb-0"
          aria-label="Toggle yearly billing"
        />
        <span className={`fw-semibold ${yearly ? 'text-dark' : 'text-muted'}`}>
          Yearly{' '}
          <Badge bg="success" className="rounded-pill ms-1">Save 2 months</Badge>
        </span>
      </div>

      {/* ---------- Pricing ---------- */}
      <Row className="g-4 justify-content-center mb-5 pt-3">
        <Col xs={12} md={6} lg={5}>
          <Reveal className="h-100">
            <Card className="premium-card border-0 h-100 text-center p-3 p-md-4">
              <Card.Body className="d-flex flex-column">
                <h4 className="fw-bold mb-3 text-secondary">Standard</h4>
                <h1 className="display-4 fw-bold mb-3">Free</h1>
                <p className="text-muted mb-4">Essential skin care features for everyone.</p>

                <ul className="list-unstyled text-start mb-4">
                  {freeFeatures.map((f, i) => (
                    <li key={i} className={`mb-3 d-flex align-items-center ${f.included ? '' : 'text-muted'}`}>
                      <span className={`me-2 ${f.included ? 'text-success' : 'text-danger'}`}>
                        {f.included ? <FiCheck /> : <FiX />}
                      </span>
                      {f.text}
                    </li>
                  ))}
                </ul>

                <Button variant="outline-dark" className="w-100 py-2 mt-auto" disabled>
                  Current Plan
                </Button>
              </Card.Body>
            </Card>
          </Reveal>
        </Col>

        <Col xs={12} md={6} lg={5}>
          <Reveal delay={120} className="h-100">
            <Card className="plan-pro premium-card h-100 text-center p-3 p-md-4 position-relative">
              <Badge
                bg="warning"
                text="dark"
                className="position-absolute top-0 start-50 translate-middle px-4 py-2 rounded-pill shadow fs-6"
              >
                <FiStar className="me-1" /> Premium
              </Badge>

              <Card.Body className="d-flex flex-column mt-3">
                <h4 className="fw-bold mb-3">Pro Care</h4>
                <h1 className="display-4 fw-bold mb-1">
                  {yearly ? 'Rs. 15,000' : 'Rs. 1,500'}
                  <span className="fs-6 fw-normal">{yearly ? '/yr' : '/mo'}</span>
                </h1>
                <p className="mb-4 opacity-75">Complete medical support and priority access.</p>

                <ul className="list-unstyled text-start mb-4">
                  {proFeatures.map((f, i) => (
                    <li key={i} className="mb-3 d-flex align-items-center">
                      <span className="me-2">
                        <FiCheck />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Button variant="light" className="w-100 py-2 mt-auto text-primary">
                  Upgrade to Pro
                </Button>
              </Card.Body>
            </Card>
          </Reveal>
        </Col>
      </Row>

      {/* ---------- Doctors ---------- */}
      <h3 className="fw-bold text-center mb-4 mt-5">Available Dermatologists</h3>

      <Row className="g-4 justify-content-center">
        {doctors.map((doc, i) => (
          <Col xs={12} md={6} lg={5} key={doc.id}>
            <Reveal delay={i * 120} className="h-100">
              <Card className="premium-card border-0 p-3 p-md-4 h-100">
                <div className="d-flex flex-column flex-sm-row align-items-center text-center text-sm-start gap-3">
                  <div className="doctor-avatar">{doc.icon}</div>
                  <div className="flex-grow-1">
                    <h5 className="fw-bold mb-1">{doc.name}</h5>
                    <p className="text-muted small mb-2">
                      <FiAward className="me-1" />
                      {doc.role} ({doc.exp})
                    </p>
                    <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-sm-start mb-3">
                      <Badge bg="primary" className="bg-opacity-10 text-primary rounded-pill px-3 py-2">
                        <FiVideo className="me-1" /> Video
                      </Badge>
                      <Badge bg="success" className="bg-opacity-10 text-success rounded-pill px-3 py-2">
                        <FiFileText className="me-1" /> Prescription
                      </Badge>
                    </div>
                    <Button variant="primary" size="sm" className="px-4" onClick={() => openBooking(doc)}>
                      Book Appointment
                    </Button>
                  </div>
                </div>
              </Card>
            </Reveal>
          </Col>
        ))}
      </Row>

      {/* ---------- Booking modal ---------- */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className="border-0">
          <Modal.Title className="fw-bold">{booked ? 'Booking Confirmed' : 'Book Appointment'}</Modal.Title>
        </Modal.Header>

        {booked ? (
          <Modal.Body className="text-center pb-4">
            <div className="success-pop">
              <FiCheck />
            </div>
            <h5 className="fw-bold mb-1">Thank you, {name}!</h5>
            <p className="text-muted mb-3">Your appointment request has been received.</p>
            <div className="p-3 rounded-4 bg-white bg-opacity-50 text-start mb-3">
              <div className="mb-2"><FiUser className="me-2 text-primary" />{doctor && doctor.name}</div>
              <div className="mb-2"><FiCalendar className="me-2 text-primary" />{date}</div>
              <div><FiClock className="me-2 text-primary" />{slot}</div>
            </div>
            <small className="text-muted d-block mb-3">
              This is a demo feature. No real booking has been made.
            </small>
            <Button variant="primary" className="px-5" onClick={() => setShowModal(false)}>
              Done
            </Button>
          </Modal.Body>
        ) : (
          <Form onSubmit={confirmBooking}>
            <Modal.Body>
              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="doctor-avatar" style={{ width: 64, height: 64, fontSize: '1.8rem' }}>
                  {doctor && doctor.icon}
                </div>
                <div>
                  <h6 className="fw-bold mb-0">{doctor && doctor.name}</h6>
                  <small className="text-muted">{doctor && doctor.role}</small>
                </div>
              </div>

              {formError && <div className="alert alert-danger py-2 small">{formError}</div>}

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Your Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Preferred Date</Form.Label>
                <Form.Control type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
              </Form.Group>

              <Form.Group>
                <Form.Label className="fw-semibold">Time Slot</Form.Label>
                <div className="d-flex flex-wrap gap-2">
                  {slots.map((s) => (
                    <button
                      type="button"
                      key={s}
                      className={`slot-btn ${slot === s ? 'selected' : ''}`}
                      onClick={() => setSlot(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Form.Group>
            </Modal.Body>
            <Modal.Footer className="border-0">
              <Button variant="outline-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" className="px-4">
                Confirm Booking
              </Button>
            </Modal.Footer>
          </Form>
        )}
      </Modal>
    </div>
  );
}

export default Doctors;