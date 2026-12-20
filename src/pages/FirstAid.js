import React, { useState } from 'react';
import { Row, Col, Card, Alert, Button } from 'react-bootstrap';
import {
  FiPhone,
  FiAlertTriangle,
  FiCheck,
  FiThermometer,
  FiDroplet,
  FiWind,
  FiSun,
  FiShield,
} from 'react-icons/fi';
import { Reveal } from '../components/Effects';

const categories = [
  {
    key: 'burns',
    title: 'Minor Burns',
    icon: <FiThermometer />,
    steps: [
      'Cool the burn with cold running water for 10-15 minutes.',
      'Do not apply ice directly to the skin.',
      'Gently remove rings or tight items near the burn before swelling starts.',
      'Cover loosely with a clean, non-fluffy cloth.',
      'Do not burst blisters. Consult a doctor before applying any ointments or creams.',
    ],
    warning: 'See a doctor for burns on the face or hands, large burns, or if the skin looks white or charred.',
  },
  {
    key: 'cuts',
    title: 'Cuts & Bleeding',
    icon: <FiDroplet />,
    steps: [
      'Wash your hands, then apply firm pressure with a clean cloth to stop the bleeding.',
      'If possible, raise the injured area above heart level.',
      'Wash the wound gently with clean water.',
      'Apply an antiseptic and cover with a clean bandage.',
      'Change the bandage daily and keep the wound clean and dry.',
    ],
    warning: 'Seek immediate medical help for deep or gaping cuts, or if bleeding does not stop after 10 minutes of firm pressure.',
  },
  {
    key: 'rashes',
    title: 'Rashes & Allergies',
    icon: <FiWind />,
    steps: [
      'Avoid scratching to prevent infection.',
      'Wash the area with mild soap and pat dry.',
      'Apply a cool, clean compress to calm the itching.',
      'Stay away from whatever you think triggered the reaction.',
    ],
    warning: 'If you have difficulty breathing or swelling of the face or throat, seek emergency medical care immediately.',
  },
];

const prevention = [
  { key: 'p1', icon: <FiSun />, title: 'Apply SPF 30+ sunscreen before going outside' },
  { key: 'p2', icon: <FiShield />, title: 'Bathe daily and wash your hands regularly' },
  { key: 'p3', icon: <FiDroplet />, title: 'Drink plenty of water to keep skin hydrated' },
];

function FirstAid() {
  const [active, setActive] = useState('burns');
  const [checked, setChecked] = useState({});

  const current = categories.find((c) => c.key === active);
  const doneCount = prevention.filter((p) => checked[p.key]).length;
  const percent = Math.round((doneCount / prevention.length) * 100);

  const toggle = (key) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="fade-in">
      {/* ---------- Header ---------- */}
      <div className="text-center mb-4">
        <h2 className="fw-bold display-6">
          First Aid &amp; <span className="gradient-text">Injury Prevention</span>
        </h2>
        <p className="text-muted lead mb-0">
          Essential tips to prevent injuries and give immediate first aid.
        </p>
      </div>

      {/* ---------- Emergency banner ---------- */}
      <Alert variant="danger" className="border-0 shadow-sm rounded-4 mb-4">
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-3">
          <div className="d-flex align-items-start flex-grow-1">
            <FiAlertTriangle size={28} className="me-3 flex-shrink-0" />
            <div>
              <h6 className="fw-bold mb-1">In a serious emergency, do not wait.</h6>
              <p className="small mb-0">
                For severe burns, heavy bleeding, trouble breathing or facial swelling, go to the
                nearest hospital or call your local emergency number (in Pakistan: Rescue 1122).
              </p>
            </div>
          </div>
          <a href="tel:1122" className="btn btn-danger px-4">
            <FiPhone className="me-2" />
            Call 1122
          </a>
        </div>
      </Alert>

      <Row className="g-4">
        {/* ---------- First aid guide ---------- */}
        <Col xs={12} lg={7}>
          <Card className="border-0 p-3 p-md-4 h-100">
            <h4 className="fw-bold mb-3">Emergency First Aid</h4>

            <div className="d-flex flex-wrap gap-2 mb-4">
              {categories.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={`filter-pill ${active === c.key ? 'active' : ''}`}
                  onClick={() => setActive(c.key)}
                >
                  {c.icon} {c.title}
                </button>
              ))}
            </div>

            {/* key makes the steps re-animate when the tab changes */}
            <div key={current.key}>
              {current.steps.map((step, i) => (
                <div className="aid-step" key={i} style={{ animationDelay: `${i * 80}ms` }}>
                  <span className="num-circle">{i + 1}</span>
                  <span>{step}</span>
                </div>
              ))}
            </div>

            <Alert variant="warning" className="border-0 shadow-sm mt-3 mb-0">
              <strong>When to see a doctor: </strong>
              {current.warning}
            </Alert>
          </Card>
        </Col>

        {/* ---------- Prevention checklist ---------- */}
        <Col xs={12} lg={5}>
          <Reveal className="h-100">
            <Card className="border-0 p-3 p-md-4 h-100">
              <h4 className="fw-bold mb-1">Daily Prevention</h4>
              <p className="text-muted small mb-3">Tick off what you have done today.</p>

              <div className="progress mb-1" style={{ height: '12px' }}>
                <div className="progress-bar" style={{ width: `${percent}%` }} />
              </div>
              <div className="d-flex justify-content-between small mb-3">
                <span className="text-muted">
                  {doneCount} of {prevention.length} done
                </span>
                <span className="fw-bold gradient-text">{percent}%</span>
              </div>

              {prevention.map((p) => (
                <button
                  type="button"
                  key={p.key}
                  className={`check-item ${checked[p.key] ? 'checked' : ''}`}
                  onClick={() => toggle(p.key)}
                >
                  <span className="check-box">
                    <FiCheck />
                  </span>
                  <span className="check-text flex-grow-1">{p.title}</span>
                  <span className="text-primary fs-5">{p.icon}</span>
                </button>
              ))}

              {percent === 100 && (
                <div className="text-center mt-3 fw-bold text-success fade-in">
                  Great job! You are all set for today. 🎉
                </div>
              )}

              <Button variant="outline-primary" size="sm" className="mt-3 align-self-start" onClick={() => setChecked({})}>
                Reset
              </Button>
            </Card>
          </Reveal>
        </Col>
      </Row>
    </div>
  );
}

export default FirstAid;