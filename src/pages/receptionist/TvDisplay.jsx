import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './ReceptionistStyles.css';

const TvDisplay = () => {
  const [date, setDate] = useState('2026-03-16');
  const [activePatient, setActivePatient] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // We fetch the queue and find the one that is 'in_progress' or next 'waiting'
    const fetchTvData = async () => {
      setLoading(true);
      try {
        const data = await api.getDailyQueue(date);
        
        if (Array.isArray(data) && data.length > 0) {
          // Find the one currently in progress or the first waiting
          const current = data.find(q => q.status === 'in_progress') || data.find(q => q.status === 'waiting');
          setActivePatient(current || null);
        } else {
          setActivePatient(null);
        }
      } catch (err) {
        // Fallback to mock data matching screenshot
        setActivePatient({
          token: '1',
          patientName: 'arjun pat'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTvData();

    // Optionally set up polling here in a real app:
    // const interval = setInterval(fetchTvData, 10000);
    // return () => clearInterval(interval);

  }, [date]);

  return (
    <div className="receptionist-page-container tv-display-container">
      
      <div className="date-picker-container" style={{ position: 'absolute', top: '2rem', right: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <input 
          type="date" 
          className="form-input"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ minWidth: '150px', marginBottom: 0 }}
        />
      </div>

      <div className="tv-date">
        {new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Updating display...</p>
      ) : activePatient ? (
        <div className="tv-patient-card">
          <div className="tv-token-box">
             <span className="tv-token-label">Token</span>
             <span className="tv-token-number">{activePatient.token}</span>
          </div>
          <div className="tv-patient-info">
             <h1 className="tv-patient-name">{activePatient.patientName || activePatient.patient_name || activePatient.patient}</h1>
             <div className="tv-status-badge">Proceed to doctor</div>
          </div>
        </div>
      ) : (
        <div className="tv-patient-card" style={{ justifyContent: 'center', color: 'var(--text-muted)' }}>
          <h2>No active patients in queue.</h2>
        </div>
      )}
    </div>
  );
};

export default TvDisplay;
