import React, { useState, useEffect } from 'react';
import NeonCard from '../components/NeonCard';
import DashboardCard from '../components/DashboardCard';
import DataTable from '../components/DataTable';
import LoadingSpinner from '../components/LoadingSpinner';
import { getDashboard, getTickets } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [dashData, ticketData] = await Promise.all([
        getDashboard(),
        getTickets(),
      ]);
      setDashboard(dashData);
      setTickets(ticketData || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !dashboard) {
    return <LoadingSpinner message="Loading Dashboard..." />;
  }

  const occupancyPercent = dashboard
    ? Math.round((dashboard.occupied_slots / dashboard.total_slots) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-neon-dark p-4 md:p-8">
      {/* Grid Background */}
      <div className="fixed inset-0 grid-pattern opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple mb-2">
            Parking Dashboard
          </h1>
          <p className="text-neon-cyan/60 font-tech">Real-time parking management system</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-neon-pink/20 border border-neon-pink/50 rounded text-neon-pink font-tech">
            {error}
          </div>
        )}

        {/* Stats Cards */}
        {dashboard && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <DashboardCard
              title="Total Slots"
              value={dashboard.total_slots}
              icon="🅿️"
              unit="slots"
              color="cyan"
            />
            <DashboardCard
              title="Occupied"
              value={dashboard.occupied_slots}
              icon="🚗"
              unit="vehicles"
              color="pink"
            />
            <DashboardCard
              title="Available"
              value={dashboard.available_slots}
              icon="✓"
              unit="free"
              color="purple"
            />
          </div>
        )}

        {/* Occupancy Bar */}
        {dashboard && (
          <NeonCard className="mb-8" glow="cyan">
            <h3 className="text-neon-cyan font-tech mb-4">Occupancy Rate</h3>
            <div className="space-y-3">
              <div className="h-3 bg-neon-dark rounded-full overflow-hidden border border-neon-cyan/30">
                <div
                  className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple transition-all duration-500"
                  style={{ width: `${occupancyPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-neon-cyan/70 font-tech text-sm">
                <span>{occupancyPercent}% Occupied</span>
                <span>{dashboard.available_slots} Slots Available</span>
              </div>
            </div>
          </NeonCard>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <ActionCard
            title="Vehicle Entry"
            icon="📥"
            onClick={() => navigate('/entry')}
            color="cyan"
          />
          <ActionCard
            title="Vehicle Exit"
            icon="📤"
            onClick={() => navigate('/exit')}
            color="pink"
          />
          <ActionCard
            title="Payment"
            icon="💳"
            onClick={() => navigate('/payment')}
            color="purple"
          />
          <ActionCard
            title="View Slots"
            icon="🎯"
            onClick={() => navigate('/slots')}
            color="cyan"
          />
        </div>

        {/* Recent Tickets */}
        <NeonCard glow="cyan">
          <h3 className="text-xl font-bold text-neon-cyan mb-4 font-tech">Active Vehicles</h3>
          <DataTable
            columns={[
              { key: 'ticket_id', label: 'Ticket' },
              { key: 'plate', label: 'Plate' },
              { key: 'slot_id', label: 'Slot' },
              {
                key: 'entry_time',
                label: 'Entry Time',
                render: (value) => new Date(value).toLocaleTimeString(),
              },
            ]}
            data={tickets.slice(0, 5)}
            loading={loading}
          />
        </NeonCard>
      </div>
    </div>
  );
}

function ActionCard({ title, icon, onClick, color }) {
  const colorClass = {
    cyan: 'border-neon-cyan/50 hover:shadow-neon hover:border-neon-cyan',
    pink: 'border-neon-pink/50 hover:shadow-neon-pink hover:border-neon-pink',
    purple: 'border-neon-purple/50 hover:shadow-neon-purple hover:border-neon-purple',
  }[color];

  return (
    <button
      onClick={onClick}
      className={`p-4 bg-neon-dark border-2 rounded-lg transition-all duration-300 hover:scale-105 ${colorClass} group`}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-neon-cyan group-hover:text-neon-pink font-tech text-sm font-bold">
        {title}
      </p>
    </button>
  );
}
