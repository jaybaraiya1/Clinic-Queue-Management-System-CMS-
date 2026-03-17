import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './PatientStyles.css';

const MyPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPrescriptions = async () => {
      setLoading(true);
      try {
        const data = await api.getMyPrescriptions();
        if (Array.isArray(data)) setPrescriptions(data);
      } catch (err) {
        console.warn("API Error:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPrescriptions();
  }, []);

  return (
    <div className="patient-page-container">
      <h2 className="patient-page-title">My Prescriptions</h2>
      <div className="patient-card">
        {loading ? (
          <p>Loading...</p>
        ) : prescriptions.length > 0 ? (
          <ul>
            {prescriptions.map(p => (
              <li key={p.id}>{p.date}: {p.summary}</li>
            ))}
          </ul>
        ) : (
          <div className="card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', margin: 0 }}>
              You have no prescriptions yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPrescriptions;
