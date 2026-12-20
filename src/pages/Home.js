import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Row, Col, Card } from 'react-bootstrap';
import {
  FiCamera,
  FiCpu,
  FiFileText,
  FiLock,
  FiZap,
  FiShield,
  FiArrowRight,
  FiCheckCircle,
  FiHeart,
} from 'react-icons/fi';
import { Reveal, CountUp } from '../components/Effects';

const words = ['Instantly.', 'Privately.', 'Anywhere.'];

const steps = [
  { icon: <FiCamera />, title: 'Upload Image', text: 'Upload a clear photo of your skin concern.' },
  { icon: <FiCpu />, title: 'AI Analysis', text: 'Our AI model analyzes the image in seconds.' },
  { icon: <FiFileText />, title: 'Get Results', text: 'Receive results along with first-aid guidance.' },
];

const features = [
  { icon: <FiLock />, title: 'Privacy First', text: 'Your images stay in your browser. Nothing is shared with third parties.' },
  { icon: <FiZap />, title: 'Lightning Fast', text: 'Get an AI screening result in just a few seconds, with no waiting in queues.' },
  { icon: <FiHeart />, title: 'Expert Guidance', text: 'Get first-aid advice and easy access to certified dermatologists.' },
];

const stats = [
  { end: 3, label: 'Scan Categories' },
  { end: 3, prefix: '<', suffix: 's', label: 'Result Time' },
  { end: 100, suffix: '%', label: 'Private & Offline' },
  { end: 24, suffix: '/7', label: 'Always Available' },
];

function Home() {
  const [wordIndex, setWordIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Rotating word in the headline
  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((i) => (i + 1) % words.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  // 3D tilt effect for the hero card
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -14, y: px * 14 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div className="fade-in">
      {/* ---------- Hero ---------- */}
      <Row className="align-items-center g-5 py-3 py-md-4">
        <Col xs={12} lg={6} className="text-center text-lg-start">
          <span className="pill-badge mb-4">
            <span className="pulse-dot" />
            AI-Powered Skin Screening
          </span>

          <h1 className="display-4 fw-bold mb-3" style={{ lineHeight: 1.15 }}>
            Your Skin Health,
            <br />
            Analyzed{' '}
            <span key={wordIndex} className="gradient-text word-swap">
              {words[wordIndex]}
            </span>
          </h1>

          <p className="lead text-muted mb-4">
            Upload a photo of your skin concern and get an instant AI analysis with
            helpful first-aid guidance, private and free.
          </p>

          <div className="d-grid d-sm-flex gap-3 justify-content-center justify-content-lg-start">
            <Link to="/scan">
              <Button variant="primary" size="lg" className="w-100 px-4">
                Start Free Scan <FiArrowRight className="ms-1" />
              </Button>
            </Link>
            <Link to="/doctors">
              <Button variant="outline-dark" size="lg" className="w-100 px-4">
                Consult Doctor
              </Button>
            </Link>
          </div>
        </Col>

        {/* Interactive hero visual */}
        <Col xs={12} lg={6}>
          <div className="hero-visual" onMouseMove={handleMove} onMouseLeave={resetTilt}>
            <div
              className="glass hero-card p-4"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <div className="scan-frame mb-3">
                <FiCamera size={48} />
                <span className="scan-line" />
              </div>

              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-semibold">Analysis Result</span>
                <span className="chip-ok">
                  <FiCheckCircle /> Done
                </span>
              </div>
              <h5 className="fw-bold mb-1">Benign Keratosis</h5>
              <div className="small text-muted mb-2">Confidence</div>
              <div className="progress" style={{ height: '10px' }}>
                <div className="progress-bar" style={{ width: '94%' }} />
              </div>
              <div className="d-flex justify-content-between small mt-1">
                <span className="text-muted">Demo preview</span>
                <span className="fw-semibold">94%</span>
              </div>
            </div>

            <div className="float-chip chip-1 glass">
              <FiShield /> 100% Private
            </div>
            <div className="float-chip chip-2 glass">
              <FiZap /> Result in seconds
            </div>
          </div>
        </Col>
      </Row>

      {/* ---------- Stats ---------- */}
      <Reveal className="mt-5">
        <Card className="border-0 py-4 px-3">
          <Row className="text-center g-3">
            {stats.map((s, i) => (
              <Col xs={6} md={3} key={i}>
                <h2 className="fw-bold gradient-text mb-0 display-6">
                  <CountUp end={s.end} prefix={s.prefix} suffix={s.suffix} />
                </h2>
                <p className="text-muted small mb-0">{s.label}</p>
              </Col>
            ))}
          </Row>
        </Card>
      </Reveal>

      {/* ---------- How it works ---------- */}
      <div className="mt-5 pt-4">
        <Reveal>
          <h2 className="text-center fw-bold mb-2">
            How <span className="gradient-text">DermaScan</span> Works
          </h2>
          <p className="text-center text-muted mb-5">Three simple steps to your skin screening.</p>
        </Reveal>

        <Row className="g-4">
          {steps.map((s, i) => (
            <Col xs={12} md={4} key={i}>
              <Reveal delay={i * 120} className="h-100">
                <Card className="premium-card border-0 h-100 p-4 text-center">
                  <div className="icon-box mx-auto mb-3">{s.icon}</div>
                  <div className="step-number mb-1">STEP {i + 1}</div>
                  <h5 className="fw-bold">{s.title}</h5>
                  <p className="text-muted small mb-0">{s.text}</p>
                </Card>
              </Reveal>
            </Col>
          ))}
        </Row>
      </div>

      {/* ---------- Why choose us ---------- */}
      <div className="mt-5 pt-4">
        <Reveal>
          <h2 className="text-center fw-bold mb-5">Why Choose DermaScan?</h2>
        </Reveal>

        <Row className="g-4">
          {features.map((f, i) => (
            <Col xs={12} sm={6} lg={4} key={i}>
              <Reveal delay={i * 120} className="h-100">
                <Card className="premium-card border-0 h-100 p-4 text-center">
                  <div className="icon-box warm mx-auto mb-3">{f.icon}</div>
                  <h5 className="fw-bold">{f.title}</h5>
                  <p className="text-muted small mb-0">{f.text}</p>
                </Card>
              </Reveal>
            </Col>
          ))}
        </Row>
      </div>

      {/* ---------- Call to action ---------- */}
      <Reveal className="mt-5">
        <Card className="cta-band text-center p-4 p-md-5">
          <h3 className="fw-bold mb-2">Ready to check your skin?</h3>
          <p className="mb-4 opacity-75">It takes less than a minute.</p>
          <div>
            <Link to="/scan">
              <Button variant="light" size="lg" className="px-5 text-primary">
                Start Your Scan <FiArrowRight className="ms-1" />
              </Button>
            </Link>
          </div>
        </Card>
      </Reveal>
    </div>
  );
}

export default Home;