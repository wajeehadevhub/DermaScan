<<<<<<< HEAD
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';

// Page imports
import Home from './pages/Home';
import Scan from './pages/Scan';
import History from './pages/History';
import FirstAid from './pages/FirstAid';
import Doctors from './pages/Doctors';
import Tips from './pages/Tips';

// Fallback page shown when no route matches
function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-4">404</h1>
      <p className="lead">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">

        {/* Navbar: collapseOnSelect closes the mobile menu after a link is clicked */}
        <Navbar
          expand="lg"
          collapseOnSelect
          data-bs-theme="dark"
          className="bg-dark shadow-sm app-navbar"
        >
          <Container>
            <Navbar.Brand as={Link} to="/" className="fw-bold">
              🩺 DermaScan
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar-nav" />
            <Navbar.Collapse id="main-navbar-nav">
              <Nav className="ms-auto">
                {/* NavLink automatically adds the "active" class for the current page */}
                <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
                <Nav.Link as={NavLink} to="/scan">Scan</Nav.Link>
                <Nav.Link as={NavLink} to="/history">History</Nav.Link>
                <Nav.Link as={NavLink} to="/first-aid">First Aid</Nav.Link>
<Nav.Link as={NavLink} to="/doctors">Doctors</Nav.Link>
<Nav.Link as={NavLink} to="/tips">Tips</Nav.Link>

              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Main content area */}
        <Container as="main" className="my-5 flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/scan" element={<Scan />} />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/first-aid" element={<FirstAid />} />
<Route path="/doctors" element={<Doctors />} />
<Route path="/tips" element={<Tips />} />
          </Routes>
        </Container>

        {/* Footer with medical disclaimer */}
        
            <footer className="bg-dark text-white text-center py-2 sticky-bottom">
          <small>
            ⚠️ This is a screening tool only and not a medical diagnosis.
            Please consult a qualified doctor to confirm.
          </small>
        </footer>

      </div>
    </Router>
  );
}

=======
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';

// Page imports
import Home from './pages/Home';
import Scan from './pages/Scan';
import History from './pages/History';
import FirstAid from './pages/FirstAid';
import Doctors from './pages/Doctors';
import Tips from './pages/Tips';

// Fallback page shown when no route matches
function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="display-4">404</h1>
      <p className="lead">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">

        {/* Navbar: collapseOnSelect closes the mobile menu after a link is clicked */}
        <Navbar
          expand="lg"
          collapseOnSelect
          data-bs-theme="dark"
          className="bg-dark shadow-sm app-navbar"
        >
          <Container>
            <Navbar.Brand as={Link} to="/" className="fw-bold">
              🩺 DermaScan
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar-nav" />
            <Navbar.Collapse id="main-navbar-nav">
              <Nav className="ms-auto">
                {/* NavLink automatically adds the "active" class for the current page */}
                <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
                <Nav.Link as={NavLink} to="/scan">Scan</Nav.Link>
                <Nav.Link as={NavLink} to="/history">History</Nav.Link>
                <Nav.Link as={NavLink} to="/first-aid">First Aid</Nav.Link>
<Nav.Link as={NavLink} to="/doctors">Doctors</Nav.Link>
<Nav.Link as={NavLink} to="/tips">Tips</Nav.Link>

              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Main content area */}
        <Container as="main" className="my-5 flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/scan" element={<Scan />} />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/first-aid" element={<FirstAid />} />
<Route path="/doctors" element={<Doctors />} />
<Route path="/tips" element={<Tips />} />
          </Routes>
        </Container>

        {/* Footer with medical disclaimer */}
        
            <footer className="bg-dark text-white text-center py-2 sticky-bottom">
          <small>
            ⚠️ This is a screening tool only and not a medical diagnosis.
            Please consult a qualified doctor to confirm.
          </small>
        </footer>

      </div>
    </Router>
  );
}

>>>>>>> 3e5ae50514364522421f7a3ebc59e55eb878a717
export default App;