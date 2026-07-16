import Explore from './pages/Explore';
import MyTickets from './pages/MyTickets';
import Scanner from './pages/Scanner';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Ticket } from 'lucide-react';
import Login from './pages/Login';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import Verify from './pages/Verify';

function App() {
  return (
    <Router>
      <div style={{ backgroundColor: '#050814', minHeight: '100vh', color: '#ffffff', fontFamily: 'system-ui, sans-serif' }}>
        
        {/* Glassmorphism Navbar */}
        <nav style={{
          padding: '1.2rem 5%',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(5, 8, 20, 0.6)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '800', fontSize: '1.5rem', color: '#ffffff', textDecoration: 'none', letterSpacing: '-0.5px' }}>
            <Ticket size={28} color="#3b82f6" />
            SmartEvent<span style={{ color: '#3b82f6' }}>AI</span>
          </Link>
          
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center', fontWeight: '500', fontSize: '0.95rem' }}>
            <Link to="/" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>Home</Link>
            <Link to="/dashboard" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>Dashboard</Link>
            <Link to="/explore" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>Explore</Link>
            <Link to="/my-tickets" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>My Tickets</Link>  
            <Link to="/scanner" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>Scanner</Link>
            <Link to="/login" style={{ 
              background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)', 
              color: 'white', 
              padding: '0.6rem 1.5rem', 
              borderRadius: '50px', 
              textDecoration: 'none', 
              boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)',
              transition: 'transform 0.2s'
            }}>
              Portal Login
            </Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/verify/:bookingId" element={<Verify />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;