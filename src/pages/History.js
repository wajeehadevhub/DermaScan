<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { Table, Button, Card, Badge, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('scanHistory')) || [];
    setHistory(savedHistory);
  }, []);

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to delete all history?")) {
      localStorage.removeItem('scanHistory');
      setHistory([]);
    }
  };

  return (
    <div className="fade-in mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1" style={{ color: '#0f172a' }}>Scan History</h2>
          <p className="text-muted small mb-0">A detailed record of your past AI screenings.</p>
        </div>
        {history.length > 0 && (
          <Button variant="outline-danger" size="sm" onClick={clearHistory} className="rounded-pill px-3">Clear All</Button>
        )}
      </div>

      {/* Dashboard Stats */}
      {history.length > 0 && (
        <Row className="mb-5">
          <Col md={4} className="mb-3">
            <Card className="border-0 shadow-sm rounded-4 bg-primary text-white">
              <Card.Body className="d-flex align-items-center justify-content-between p-4">
                <div>
                  <h6 className="mb-1 text-white-50 fw-semibold">Total Scans</h6>
                  <h2 className="fw-bold mb-0 display-5">{history.length}</h2>
                </div>
                <div className="fs-1 opacity-50">📊</div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-3">
            <Card className="border-0 shadow-sm rounded-4 bg-success text-white">
              <Card.Body className="d-flex align-items-center justify-content-between p-4">
                <div>
                  <h6 className="mb-1 text-white-50 fw-semibold">Normal / Benign</h6>
                  <h2 className="fw-bold mb-0 display-5">{history.filter(h => h.prediction.includes('Benign') || h.prediction.includes('Normal')).length}</h2>
                </div>
                <div className="fs-1 opacity-50">✅</div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-3">
            <Card className="border-0 shadow-sm rounded-4 bg-warning text-dark">
              <Card.Body className="d-flex align-items-center justify-content-between p-4">
                <div>
                  <h6 className="mb-1 text-dark-50 fw-semibold">Issues Found</h6>
                  <h2 className="fw-bold mb-0 display-5">{history.filter(h => !h.prediction.includes('Benign') && !h.prediction.includes('Normal')).length}</h2>
                </div>
                <div className="fs-1 opacity-50">⚠️</div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* History Table */}
      {history.length === 0 ? (
        <Card className="text-center p-5 premium-card border-0">
          <h1 className="display-1 mb-3">📭</h1>
          <h4 className="text-muted fw-bold">No records found.</h4>
          <p className="text-muted mb-4">You haven't performed any skin scans yet.</p>
          <Link to="/scan">
            <Button variant="primary" className="px-5 py-2 rounded-pill shadow-sm">Start Your First Scan</Button>
          </Link>
        </Card>
      ) : (
        <Card className="premium-card border-0 p-4">
          <Table responsive hover className="align-middle mb-0">
            <thead>
              <tr>
                <th className="text-secondary">Date & Time</th>
                <th className="text-secondary">Concern Type</th>
                <th className="text-secondary">AI Prediction</th>
                <th className="text-secondary">Confidence</th>
                <th className="text-secondary">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id}>
                  <td className="fw-semibold text-muted">{item.date}</td>
                  <td><Badge bg="primary" bg-opacity-75 className="px-3 py-2 rounded-pill">{item.type}</Badge></td>
                  <td className="fw-bold" style={{ color: '#0f172a' }}>{item.prediction}</td>
                  <td className="fw-semibold text-secondary">{item.confidence}</td>
                  <td><Badge bg="success" className="bg-opacity-25 text-success px-3 py-2 rounded-pill border border-success border-opacity-25">Completed</Badge></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </div>
  );
}

=======
import React, { useState, useEffect } from 'react';
import { Table, Button, Card, Badge, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('scanHistory')) || [];
    setHistory(savedHistory);
  }, []);

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to delete all history?")) {
      localStorage.removeItem('scanHistory');
      setHistory([]);
    }
  };

  return (
    <div className="mt-4 fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Scan History</h2>
          <p className="text-muted small mb-0">A record of all your previous scans.</p>
        </div>
        {history.length > 0 && (
          <Button variant="outline-danger" size="sm" onClick={clearHistory}>Clear All History</Button>
        )}
      </div>

      {/* Dashboard Stats */}
      {history.length > 0 && (
        <Row className="mb-4">
          <Col md={4}>
            <Card className="border-0 shadow-sm bg-primary text-white rounded-4 mb-3">
              <Card.Body className="d-flex align-items-center justify-content-between">
                <div>
                  <h6 className="mb-1 text-white-50">Total Scans</h6>
                  <h2 className="fw-bold mb-0">{history.length}</h2>
                </div>
                <div className="fs-1 opacity-50">📊</div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="border-0 shadow-sm bg-success text-white rounded-4 mb-3">
              <Card.Body className="d-flex align-items-center justify-content-between">
                <div>
                  <h6 className="mb-1 text-white-50">Normal Cases</h6>
                  <h2 className="fw-bold mb-0">{history.filter(h => h.prediction.includes('Benign') || h.prediction.includes('Normal')).length}</h2>
                </div>
                <div className="fs-1 opacity-50">✅</div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* History Table */}
      {history.length === 0 ? (
        <Card className="text-center p-5 shadow-sm border-0 rounded-4">
          <h1 className="display-4 mb-3">📭</h1>
          <h5 className="text-muted">No scan history found.</h5>
          <Link to="/scan" className="mt-3">
            <Button variant="primary" className="px-4 rounded-pill shadow-sm">Start a New Scan</Button>
          </Link>
        </Card>
      ) : (
        <Card className="shadow-sm border-0 rounded-4 p-3">
          <Table responsive hover className="align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Date & Time</th>
                <th>Scan Type</th>
                <th>AI Result</th>
                <th>Confidence</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id}>
                  <td className="fw-semibold text-muted">{item.date}</td>
                  <td><Badge bg="secondary" className="px-2 py-1">{item.type}</Badge></td>
                  <td className="fw-bold text-success">{item.prediction}</td>
                  <td>{item.confidence}</td>
                  <td><Badge bg="success" className="bg-opacity-25 text-success">Completed</Badge></td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </div>
  );
}

>>>>>>> 3e5ae50514364522421f7a3ebc59e55eb878a717
export default History;