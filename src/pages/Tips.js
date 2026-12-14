import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';

function Tips() {
  const tipsData = [
    { icon: '🥗', title: 'Maintain a Healthy Diet', desc: 'Consume foods rich in Vitamins A, C, and E, like carrots, spinach, and citrus fruits. These nutrients nourish your skin from within.' },
    { icon: '💤', title: 'Ensure Adequate Sleep', desc: 'Getting 7-8 hours of sleep is crucial for skin repair. Lack of sleep can lead to breakouts, dullness, and premature wrinkles.' },
    { icon: '🚭', title: 'Avoid Smoking', desc: 'Smoking damages collagen and elastin fibers in the skin, accelerating the aging process and causing early wrinkles.' },
    { icon: '🧴', title: 'Moisturize Daily', desc: 'Apply a good moisturizer while your skin is still slightly damp after bathing. This locks in moisture and prevents dryness.' },
    { icon: '☀️', title: 'Practice Sun Protection', desc: 'Use an umbrella, wear a wide-brimmed hat, and apply sunscreen when going out. UV rays are a leading cause of skin cancer.' },
    { icon: '🧼', title: 'Never Sleep with Makeup On', desc: 'Always remove makeup before bed. Leaving it on clogs pores, traps dirt, and can lead to severe acne and irritation.' },
  ];

  return (
    <div className="fade-in mt-4">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-5" style={{ color: '#0f172a' }}>Daily Skin Care Tips</h2>
        <p className="text-muted lead">Expert advice to maintain healthy, glowing skin.</p>
      </div>

      <Row>
        {tipsData.map((tip, index) => (
          <Col md={4} key={index} className="mb-4">
            <Card className="premium-card border-0 h-100 p-4 text-center">
              <div className="display-3 mb-3">{tip.icon}</div>
              <h4 className="fw-bold text-dark mb-3">{tip.title}</h4>
              <p className="text-muted small mb-0">{tip.desc}</p>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default Tips;