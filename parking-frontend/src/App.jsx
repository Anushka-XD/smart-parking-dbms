import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Entry from './pages/Entry';
import Exit from './pages/Exit';
import Payment from './pages/Payment';
import Tickets from './pages/Tickets';
import History from './pages/History';
import Slots from './pages/Slots';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-neon-dark text-neon-cyan">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/entry" element={<Entry />} />
            <Route path="/exit" element={<Exit />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/history" element={<History />} />
            <Route path="/slots" element={<Slots />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
