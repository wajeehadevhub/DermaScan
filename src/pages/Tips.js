import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Card, Badge, Button } from 'react-bootstrap';
import {
  FiHeart,
  FiSunrise,
  FiSun,
  FiMoon,
  FiCheck,
  FiStar,
  FiArrowRight,
} from 'react-icons/fi';
import { Reveal } from '../components/Effects';

const tipsData = [
  {
    icon: '🥗',
    title: 'Maintain a Healthy Diet',
    category: 'Nutrition',
    desc: 'Consume foods rich in Vitamins A, C, and E, like carrots, spinach, and citrus fruits. These nutrients nourish your skin from within.',
  },
  {
    icon: '💤',
    title: 'Ensure Adequate Sleep',
    category: 'Lifestyle',
    desc: 'Getting 7-8 hours of sleep is crucial for skin repair. Lack of sleep can lead to breakouts, dullness, and premature wrinkles.',
  },
  {
    icon: '🚭',
    title: 'Avoid Smoking',
    category: 'Lifestyle',
    desc: 'Smoking damages collagen and elastin fibers in the skin, accelerating the aging process and causing early wrinkles.',
  },
  {
    icon: '🧴',
    title: 'Moisturize Daily',
    category: 'Skin Care',
    desc: 'Apply a good moisturizer while your skin is still slightly damp after bathing. This locks in moisture and prevents dryness.',
  },
  {
    icon: '☀️',
    title: 'Practice Sun Protection',
    category: 'Protection',
    desc: 'Use an umbrella, wear a wide-brimmed hat, and apply sunscreen when going out. UV rays are a leading cause of skin cancer.',
  },
  {
    icon: '🧼',
    title: 'Never Sleep with Makeup On',
    category: 'Skin Care',
    desc: 'Always remove makeup before bed. Leaving it on clogs pores, traps dirt, and can lead to severe acne and irritation.',
  },
];

const routine = {
  morning: {
    label: 'Morning',
    icon: <FiSunrise />,
    steps: ['Wash face with a mild cleanser', 'Apply moisturizer', 'Apply sunscreen (SPF 30+)'],
  },
  afternoon: {
    label: 'Afternoon',
    icon: <FiSun />,
    steps: ['Drink water regularly', 'Reapply sunscreen if outdoors', 'Avoid touching your face'],
  },
  night: {
    label: 'Night',
    icon: <FiMoon />,
    steps: ['Remove makeup completely', 'Cleanse your face', 'Moisturize and sleep 7-8 hours'],
  },
};

const categories = ['All', ...Array.from(new Set(tipsData.map((t) => t.category))), 'Favourites'];

function Tips() {
  const [filter, setFilter] = useState('All');
  const [liked, setLiked] = useState([]);
  const [period, setPeriod] = useState('morning');
  const [checked, setChecked] = useState({});

  // Load saved favourites
  useEffect(() => {
    try {
      setLiked(JSON.parse(localStorage.getItem('likedTips')) || []);
    } catch (err) {
      setLiked([]);
    }
  }, []);

  const toggleLike = (title) => {
    const next = liked.includes(title) ? liked.filter((t) => t !== title) : [...liked, title];
    setLiked(next);
    try {
      localStorage.setItem('likedTips', JSON.stringify(next));
    } catch (err) {
      // ignore storage errors
    }
  };

  const toggleCheck = (key) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const visibleTips = tipsData.filter((t) => {
    if (filter === 'All') return true;
    if (filter === 'Favourites') return liked.includes(t.title);
    return t.category === filter;
  });

  const tipOfDay = tipsData[new Date().getDate() % tipsData.length];

  const totalSteps = Object.values(routine).reduce((sum, r) => sum + r.steps.length, 0);
  const doneSteps = Object.values(checked).filter(Boolean).length;
  const percent = Math.round((doneSteps / totalSteps) * 100);

  return (
    <div className="fade-in">
      {/* ---------- Header ---------- */}
      <div className="text-center mb-4">
        <h2 className="fw-bold display-6">
          Daily <span className="gradient-text">Skin Care Tips</span>
        </h2>
        <p className="text-muted lead mb-0">Simple habits to keep your skin healthy and glowing.</p>
      </div>

      {/* ---------- Tip of the day ---------- */}
      <Card className="tip-of-day p-4 p-md-5 mb-5 shadow">
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-3">
          <div style={{ fontSize: '3.5rem' }}>{tipOfDay.icon}</div>
          <div>
            <Badge bg="light" text="dark" className="rounded-pill px-3 py-2 mb-2">
              <FiStar className="me-1" /> Tip of the Day
            </Badge>
            <h4 className="fw-bold mb-1">{tipOfDay.title}</h4>
            <p className="mb-0 opacity-75">{tipOfDay.desc}</p>
          </div>
        </div>
      </Card>

      {/* ---------- Filters ---------- */}
      <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`filter-pill ${filter === c ? 'active' : ''}`}
            onClick={() => setFilter(c)}
          >
            {c === 'Favourites' && <FiHeart />} {c}
          </button>
        ))}
      </div>

      {/* ---------- Tips grid ---------- */}
      {visibleTips.length === 0 ? (
        <Card className="border-0 text-center p-5">
          <h5 className="fw-bold">No favourites yet</h5>
          <p className="text-muted mb-0">Tap the heart on any tip to save it here.</p>
        </Card>
      ) : (
        <Row className="g-4">
          {visibleTips.map((tip, i) => {
            const isLiked = liked.includes(tip.title);
            return (
              <Col xs={12} sm={6} lg={4} key={tip.title}>
                <Reveal delay={i * 80} className="h-100">
                  <Card className="premium-card tip-card border-0 h-100 p-4 text-center">
                    <button
                      type="button"
                      className={`heart-btn ${isLiked ? 'liked' : ''}`}
                      onClick={() => toggleLike(tip.title)}
                      aria-label="Save tip"
                    >
                      <FiHeart />
                    </button>
                    <div className="tip-circle">{tip.icon}</div>
                    <div className="mb-2">
                      <Badge bg="primary" className="bg-opacity-10 text-primary rounded-pill px-3 py-2">
                        {tip.category}
                      </Badge>
                    </div>
                    <h5 className="fw-bold mb-3">{tip.title}</h5>
                    <p className="text-muted small mb-0">{tip.desc}</p>
                  </Card>
                </Reveal>
              </Col>
            );
          })}
        </Row>
      )}

      {/* ---------- Daily routine ---------- */}
      <div className="mt-5 pt-3">
        <Reveal>
          <h3 className="text-center fw-bold mb-1">Your Daily Routine</h3>
          <p className="text-center text-muted mb-4">Tick off each step as you complete it.</p>
        </Reveal>

        <Card className="border-0 p-3 p-md-4">
          <div className="d-flex flex-wrap gap-2 justify-content-center mb-4">
            {Object.keys(routine).map((key) => (
              <button
                key={key}
                type="button"
                className={`filter-pill ${period === key ? 'active' : ''}`}
                onClick={() => setPeriod(key)}
              >
                {routine[key].icon} {routine[key].label}
              </button>
            ))}
          </div>

          <div className="progress mb-1" style={{ height: '12px' }}>
            <div className="progress-bar" style={{ width: `${percent}%` }} />
          </div>
          <div className="d-flex justify-content-between small mb-4">
            <span className="text-muted">
              {doneSteps} of {totalSteps} steps done today
            </span>
            <span className="fw-bold gradient-text">{percent}%</span>
          </div>

          <div key={period}>
            {routine[period].steps.map((step, i) => {
              const key = `${period}-${i}`;
              return (
                <button
                  type="button"
                  key={key}
                  className={`check-item ${checked[key] ? 'checked' : ''}`}
                  onClick={() => toggleCheck(key)}
                >
                  <span className="check-box">
                    <FiCheck />
                  </span>
                  <span className="check-text">{step}</span>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {/* ---------- Call to action ---------- */}
      <Reveal className="mt-5">
        <Card className="cta-band text-center p-4 p-md-5">
          <h3 className="fw-bold mb-2">Worried about a skin concern?</h3>
          <p className="mb-4 opacity-75">Run a quick AI screening in less than a minute.</p>
          <div className="d-grid d-sm-flex gap-3 justify-content-center">
            <Link to="/scan">
              <Button variant="light" size="lg" className="w-100 px-5 text-primary">
                Start Free Scan <FiArrowRight className="ms-1" />
              </Button>
            </Link>
            <Link to="/doctors">
              <Button variant="outline-light" size="lg" className="w-100 px-5">
                Consult Doctor
              </Button>
            </Link>
          </div>
        </Card>
      </Reveal>
    </div>
  );
}

export default Tips;