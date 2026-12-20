import React, { useState, useEffect } from 'react';
import { Button, Card, Badge, Row, Col, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import {
  FiSearch,
  FiTrash2,
  FiCheckCircle,
  FiAlertTriangle,
  FiBarChart2,
  FiInbox,
  FiList,
  FiPlus,
} from 'react-icons/fi';
import { Reveal, CountUp } from '../components/Effects';

const isNormal = (h) =>
  h.prediction.includes('Benign') ||
  h.prediction.includes('Normal') ||
  h.prediction.includes('Healthy');

const tooltipStyle = {
  borderRadius: 12,
  border: 'none',
  background: 'rgba(15, 23, 42, 0.92)',
  color: '#fff',
};

function History() {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    try {
      setHistory(JSON.parse(localStorage.getItem('scanHistory')) || []);
    } catch (err) {
      setHistory([]);
    }
  }, []);

  const save = (list) => {
    setHistory(list);
    localStorage.setItem('scanHistory', JSON.stringify(list));
  };

  // Put a deleted record back (used by the Undo button)
  const restore = (item, index) => {
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem('scanHistory')) || [];
    } catch (err) {
      list = [];
    }
    list.splice(Math.min(index, list.length), 0, item);
    save(list);
  };

  const deleteOne = (id) => {
    const index = history.findIndex((h) => h.id === id);
    const removed = history[index];
    save(history.filter((h) => h.id !== id));

    toast(
      (t) => (
        <span className="d-flex align-items-center gap-3">
          Record deleted
          <button
            type="button"
            className="btn btn-primary btn-sm py-0 px-3"
            onClick={() => {
              restore(removed, index);
              toast.dismiss(t.id);
            }}
          >
            Undo
          </button>
        </span>
      ),
      { icon: '🗑️', duration: 4500 }
    );
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to delete all history?')) {
      localStorage.removeItem('scanHistory');
      setHistory([]);
      toast.success('All history cleared');
    }
  };

  const normalCount = history.filter(isNormal).length;
  const issueCount = history.length - normalCount;

  const filtered = history.filter((h) => {
    const matchFilter =
      filter === 'all' || (filter === 'normal' ? isNormal(h) : !isNormal(h));
    const matchQuery = `${h.prediction} ${h.type}`.toLowerCase().includes(query.toLowerCase());
    return matchFilter && matchQuery;
  });

  // Chart data
  const pieData = [
    { name: 'Normal', value: normalCount, color: '#22c55e' },
    { name: 'Issues', value: issueCount, color: '#f59e0b' },
  ].filter((d) => d.value > 0);

  const trendData = history
    .slice(0, 10)
    .reverse()
    .map((h, i) => ({ name: `#${i + 1}`, confidence: parseFloat(h.confidence) || 0 }));

  const stats = [
    { label: 'Total Scans', value: history.length, icon: <FiBarChart2 />, cls: '' },
    { label: 'Normal / Benign', value: normalCount, icon: <FiCheckCircle />, cls: '' },
    { label: 'Issues Found', value: issueCount, icon: <FiAlertTriangle />, cls: 'warm' },
  ];

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'normal', label: 'Normal' },
    { key: 'issues', label: 'Issues' },
  ];

  return (
    <div className="fade-in">
      {/* ---------- Header ---------- */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            Scan <span className="gradient-text">History</span>
          </h2>
          <p className="text-muted small mb-0">A record of your past AI screenings.</p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/scan">
            <Button variant="primary" size="sm" className="px-3">
              <FiPlus className="me-1" /> New Scan
            </Button>
          </Link>
          {history.length > 0 && (
            <Button variant="outline-danger" size="sm" className="px-3" onClick={clearAll}>
              <FiTrash2 className="me-1" /> Clear All
            </Button>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        /* ---------- Empty state ---------- */
        <Card className="text-center p-4 p-md-5 border-0">
          <div className="icon-box mx-auto mb-3" style={{ width: 90, height: 90, fontSize: '2.4rem' }}>
            <FiInbox />
          </div>
          <h4 className="fw-bold">No records found</h4>
          <p className="text-muted mb-4">You haven't performed any skin scans yet.</p>
          <div>
            <Link to="/scan">
              <Button variant="primary" size="lg" className="px-5">Start Your First Scan</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <>
          {/* ---------- Stats ---------- */}
          <Row className="g-3 mb-4">
            {stats.map((s, i) => (
              <Col xs={12} sm={4} key={i}>
                <Reveal delay={i * 100} className="h-100">
                  <Card className="premium-card border-0 h-100">
                    <Card.Body className="d-flex align-items-center justify-content-between p-4">
                      <div>
                        <div className="text-muted fw-semibold small mb-1">{s.label}</div>
                        <h2 className="fw-bold gradient-text mb-0 display-5">
                          <CountUp end={s.value} duration={900} />
                        </h2>
                      </div>
                      <div className={`icon-box ${s.cls}`}>{s.icon}</div>
                    </Card.Body>
                  </Card>
                </Reveal>
              </Col>
            ))}
          </Row>

          {/* ---------- Charts ---------- */}
          <Row className="g-3 mb-4">
            <Col xs={12} lg={5}>
              <Reveal className="h-100">
                <Card className="border-0 p-4 h-100">
                  <h5 className="fw-bold mb-3">Results Overview</h5>
                  <div style={{ width: '100%', height: 220 }}>
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={pieData}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={55}
                          outerRadius={85}
                          paddingAngle={4}
                          stroke="none"
                        >
                          {pieData.map((d) => (
                            <Cell key={d.name} fill={d.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: '#fff' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="d-flex justify-content-center gap-4 small mt-2">
                    <span>
                      <span className="legend-dot" style={{ background: '#22c55e' }} />
                      Normal ({normalCount})
                    </span>
                    <span>
                      <span className="legend-dot" style={{ background: '#f59e0b' }} />
                      Issues ({issueCount})
                    </span>
                  </div>
                </Card>
              </Reveal>
            </Col>

            <Col xs={12} lg={7}>
              <Reveal delay={100} className="h-100">
                <Card className="border-0 p-4 h-100">
                  <h5 className="fw-bold mb-3">Confidence Trend (last 10 scans)</h5>
                  {trendData.length < 2 ? (
                    <div className="text-center text-muted py-5">
                      Do at least 2 scans to see your trend.
                    </div>
                  ) : (
                    <div style={{ width: '100%', height: 250, color: 'inherit' }}>
                      <ResponsiveContainer>
                        <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.5} />
                              <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
                          <XAxis dataKey="name" tick={{ fill: 'currentColor', fontSize: 12 }} />
                          <YAxis domain={[60, 100]} tick={{ fill: 'currentColor', fontSize: 12 }} />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            itemStyle={{ color: '#fff' }}
                            formatter={(v) => [`${v}%`, 'Confidence']}
                          />
                          <Area
                            type="monotone"
                            dataKey="confidence"
                            stroke="#6366f1"
                            strokeWidth={3}
                            fill="url(#trendFill)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </Card>
              </Reveal>
            </Col>
          </Row>

          {/* ---------- Search + filters ---------- */}
          <Row className="g-3 align-items-center mb-4">
            <Col xs={12} md={6}>
              <div className="search-box">
                <FiSearch />
                <Form.Control
                  type="text"
                  placeholder="Search by result or type..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </Col>
            <Col xs={12} md={6}>
              <div className="d-flex flex-wrap gap-2 justify-content-md-end">
                {filters.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    className={`filter-pill ${filter === f.key ? 'active' : ''}`}
                    onClick={() => setFilter(f.key)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </Col>
          </Row>

          {/* ---------- List ---------- */}
          {filtered.length === 0 ? (
            <Card className="border-0 text-center p-5">
              <FiList size={36} className="text-muted mx-auto mb-2" />
              <h5 className="fw-bold">No matching records</h5>
              <p className="text-muted mb-0">Try a different search or filter.</p>
            </Card>
          ) : (
            filtered.map((item, i) => {
              const ok = isNormal(item);
              const pct = parseFloat(item.confidence) || 0;
              return (
                <Card
                  key={item.id}
                  className="history-item border-0 mb-3 p-3"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className={`status-circle ${ok ? 'ok' : 'warn'}`}>
                      {ok ? <FiCheckCircle /> : <FiAlertTriangle />}
                    </div>

                    <div className="flex-grow-1">
                      <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                        <h5 className="fw-bold mb-0">{item.prediction}</h5>
                        <Badge bg="primary" className="rounded-pill px-3 py-2">{item.type}</Badge>
                      </div>
                      <small className="text-muted">{item.date}</small>
                      <div className="d-flex align-items-center gap-2 mt-2">
                        <div className="progress flex-grow-1" style={{ height: '8px' }}>
                          <div className="progress-bar" style={{ width: `${pct}%` }} />
                        </div>
                        <small className="fw-semibold">{item.confidence}</small>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => deleteOne(item.id)}
                      aria-label="Delete record"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </Card>
              );
            })
          )}
        </>
      )}
    </div>
  );
}

export default History;