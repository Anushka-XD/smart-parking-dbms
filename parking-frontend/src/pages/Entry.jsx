import React, { useState } from 'react';
import NeonCard from '../components/NeonCard';
import GlowButton from '../components/GlowButton';
import LoadingSpinner from '../components/LoadingSpinner';
import { createEntry } from '../services/api';

export default function Entry() {
  const [formData, setFormData] = useState({
    plate: '',
    customer_name: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'plate' ? value.toUpperCase() : value,
    }));
  };

  const validatePlate = (plate) => {
    // 3-12 chars, letters/numbers/hyphen only
    const regex = /^[A-Z0-9-]{3,12}$/;
    return regex.test(plate);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);

    if (!formData.plate) {
      setError('License plate is required');
      return;
    }

    if (!validatePlate(formData.plate)) {
      setError('Invalid plate format (3-12 characters, letters/numbers/hyphen)');
      return;
    }

    try {
      setLoading(true);
      const result = await createEntry(formData);
      setSuccess(result);
      setFormData({ plate: '', customer_name: '', phone: '' });
    } catch (err) {
      if (err.status === 409) {
        setError('Vehicle already checked in or no available slots');
      } else {
        setError(err.message || 'Entry failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neon-dark p-4 md:p-8">
      <div className="fixed inset-0 grid-pattern opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-neon-cyan mb-2 text-center">Vehicle Entry</h1>
        <p className="text-neon-cyan/60 font-tech text-center mb-8">Check in your vehicle</p>

        <NeonCard glow="cyan">
          {success ? (
            <SuccessCard
              data={success}
              onReset={() => setSuccess(null)}
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Plate Input */}
              <div>
                <label className="block text-neon-cyan font-tech mb-2">
                  License Plate *
                </label>
                <input
                  type="text"
                  name="plate"
                  value={formData.plate}
                  onChange={handleChange}
                  placeholder="ABC-123 or ABC123"
                  maxLength="12"
                  className="w-full px-4 py-3 bg-neon-dark border-2 border-neon-cyan/50 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors placeholder:text-neon-cyan/30"
                />
              </div>

              {/* Customer Name */}
              <div>
                <label className="block text-neon-cyan font-tech mb-2">
                  Customer Name (Optional)
                </label>
                <input
                  type="text"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  placeholder="Enter name"
                  className="w-full px-4 py-3 bg-neon-dark border-2 border-neon-cyan/30 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors placeholder:text-neon-cyan/30"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-neon-cyan font-tech mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 555 0100"
                  className="w-full px-4 py-3 bg-neon-dark border-2 border-neon-cyan/30 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors placeholder:text-neon-cyan/30"
                />
              </div>

              {error && (
                <div className="p-4 bg-neon-pink/20 border border-neon-pink/50 rounded text-neon-pink font-tech text-sm">
                  {error}
                </div>
              )}

              <GlowButton
                type="submit"
                fullWidth
                loading={loading}
                variant="primary"
                size="lg"
              >
                Check In Vehicle
              </GlowButton>
            </form>
          )}
        </NeonCard>
      </div>
    </div>
  );
}

function SuccessCard({ data, onReset }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="inline-block p-4 bg-neon-cyan/20 rounded-full mb-4">
          <span className="text-5xl">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-neon-cyan mb-2">Entry Successful!</h2>
        <p className="text-neon-cyan/60 font-tech">Your vehicle has been checked in</p>
      </div>

      <div className="space-y-4 bg-neon-dark p-6 rounded border border-neon-cyan/30">
        <DetailRow label="Ticket ID" value={data.ticket_id} />
        <DetailRow label="Slot Number" value={data.slot_id} />
        <DetailRow
          label="Entry Time"
          value={new Date(data.entry_time).toLocaleTimeString()}
        />
      </div>

      <GlowButton
        onClick={onReset}
        fullWidth
        variant="secondary"
      >
        Check In Another Vehicle
      </GlowButton>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between items-center text-neon-cyan/70 font-tech">
      <span>{label}:</span>
      <span className="font-bold text-neon-cyan">{value}</span>
    </div>
  );
}
