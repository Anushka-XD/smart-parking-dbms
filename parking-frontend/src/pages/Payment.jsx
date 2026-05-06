import React, { useState } from 'react';
import NeonCard from '../components/NeonCard';
import GlowButton from '../components/GlowButton';
import { makePayment } from '../services/api';

export default function Payment() {
  const [formData, setFormData] = useState({
    ticket_id: '',
    amount: '',
    method: 'card',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);

    if (!formData.ticket_id || isNaN(formData.ticket_id)) {
      setError('Please enter a valid ticket ID');
      return;
    }

    if (!formData.amount || isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    try {
      setLoading(true);
      const result = await makePayment({
        ticket_id: parseInt(formData.ticket_id),
        amount: parseFloat(formData.amount),
        method: formData.method,
      });
      setSuccess(result);
      setFormData({ ticket_id: '', amount: '', method: 'card' });
    } catch (err) {
      setError(err.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neon-dark p-4 md:p-8">
      <div className="fixed inset-0 grid-pattern opacity-5 pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-neon-cyan mb-2 text-center">Payment</h1>
        <p className="text-neon-cyan/60 font-tech text-center mb-8">Complete parking fee payment</p>

        <NeonCard glow="cyan">
          {success ? (
            <PaymentSuccessCard
              data={success}
              onReset={() => setSuccess(null)}
            />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-neon-cyan font-tech mb-2">
                  Ticket ID *
                </label>
                <input
                  type="number"
                  name="ticket_id"
                  value={formData.ticket_id}
                  onChange={handleChange}
                  placeholder="Enter ticket ID"
                  className="w-full px-4 py-3 bg-neon-dark border-2 border-neon-cyan/50 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors placeholder:text-neon-cyan/30"
                />
              </div>

              <div>
                <label className="block text-neon-cyan font-tech mb-2">
                  Amount ($) *
                </label>
                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-3 bg-neon-dark border-2 border-neon-cyan/50 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors placeholder:text-neon-cyan/30"
                />
              </div>

              <div>
                <label className="block text-neon-cyan font-tech mb-2">
                  Payment Method *
                </label>
                <select
                  name="method"
                  value={formData.method}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-neon-dark border-2 border-neon-cyan/50 text-neon-cyan font-tech rounded focus:border-neon-cyan focus:outline-none transition-colors"
                >
                  <option value="card">💳 Credit/Debit Card</option>
                  <option value="cash">💵 Cash</option>
                  <option value="upi">📱 UPI</option>
                </select>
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
                Complete Payment
              </GlowButton>
            </form>
          )}
        </NeonCard>
      </div>
    </div>
  );
}

function PaymentSuccessCard({ data, onReset }) {
  const methodEmoji = {
    card: '💳',
    cash: '💵',
    upi: '📱',
  }[data.method] || '💰';

  return (
    <div className="space-y-6">
      <div className="text-center mb-8 animate-bounce">
        <div className="inline-block p-4 bg-neon-cyan/20 rounded-full mb-4">
          <span className="text-5xl">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-neon-cyan mb-2">Payment Successful!</h2>
        <p className="text-neon-cyan/60 font-tech">Your payment has been processed</p>
      </div>

      <div className="space-y-4 bg-neon-dark p-6 rounded border border-neon-cyan/30">
        <PaymentRow label="Payment ID" value={data.payment_id} />
        <PaymentRow label="Ticket ID" value={data.ticket_id} />
        <PaymentRow label="Amount" value={`$${data.amount.toFixed(2)}`} highlight />
        <PaymentRow label="Method" value={`${methodEmoji} ${data.method.toUpperCase()}`} />
        <PaymentRow
          label="Time"
          value={new Date(data.paid_at).toLocaleString()}
        />
      </div>

      <div className="p-4 bg-neon-purple/10 border border-neon-purple/30 rounded">
        <p className="text-neon-cyan font-tech text-sm text-center">
          Thank you for using Smart Parking. Have a great day! 🚗
        </p>
      </div>

      <GlowButton
        onClick={onReset}
        fullWidth
        variant="secondary"
      >
        Process Another Payment
      </GlowButton>
    </div>
  );
}

function PaymentRow({ label, value, highlight }) {
  return (
    <div className={`flex justify-between items-center font-tech ${
      highlight
        ? 'text-neon-pink text-lg font-bold'
        : 'text-neon-cyan/70'
    }`}>
      <span>{label}:</span>
      <span className={highlight ? 'text-neon-pink' : 'text-neon-cyan'}>
        {value}
      </span>
    </div>
  );
}
