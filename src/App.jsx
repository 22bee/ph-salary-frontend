import React, { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function App() {
  const [monthly, setMonthly] = useState(30000);
  const [frequency, setFrequency] = useState('monthly');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!monthly || isNaN(monthly)) {
      alert('Please enter a valid gross salary');
      return;
    }

    setLoading(true);
    try {
      const payload = { grossSalary: Number(monthly), frequency };
      const res = await fetch(`${API_URL}/api/calculate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Server error');
      const data = await res.json();
      setResult(data);
    } catch (err) {
      alert('Calculation failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') submit();
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        background: '#f4f6fa',
      }}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '12px',
          padding: '2rem',
          width: '400px',
          boxShadow: '0 6px 24px rgba(2,6,23,0.06)',
        }}
      >
        <h1 style={{ color: '#0166ff', marginBottom: '1rem' }}>
          PH Salary Calculator
        </h1>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <label>Gross Salary:</label>
            <input
              type="number"
              value={monthly}
              onChange={(e) => setMonthly(e.target.value)}
              onKeyDown={handleKeyPress}
              style={{
                width: '100%',
                padding: '0.5rem',
                marginTop: '0.25rem',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div>
            <label>Frequency:</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              onKeyDown={handleKeyPress}
              style={{
                width: '100%',
                padding: '0.5rem',
                marginTop: '0.25rem',
                boxSizing: 'border-box',
              }}
            >
              <option value="monthly">Monthly</option>
              <option value="semi-monthly">Semi-Monthly</option>
              <option value="daily">Daily</option>
              <option value="hourly">Hourly</option>
            </select>
          </div>
        </div>

        <button
          onClick={submit}
          style={{
            background: '#0166ff',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            width: '100%',
            marginBottom: '1rem',
          }}
          disabled={loading}
        >
          {loading ? 'Calculating...' : 'Calculate'}
        </button>

        {result && (
          <div style={{ borderTop: '1px solid #ccc', paddingTop: '1rem' }}>
            <h2>Result</h2>
            <p>
              Gross ({result.periodLabel}): ₱{result.gross.toLocaleString()}
            </p>
            <p>SSS (employee): ₱{result.sssEmployee.toLocaleString()}</p>
            <p>
              PhilHealth (employee): ₱{result.philhealthEmployee.toLocaleString()}
            </p>
            <p>Pag-IBIG (employee): ₱{result.pagibigEmployee.toLocaleString()}</p>
            <p>Withholding Tax: ₱{result.withholdingTax.toLocaleString()}</p>
            <h3>Net Take-home: ₱{result.net.toLocaleString()}</h3>
          </div>
        )}
      </div>
    </div>
  );
}
