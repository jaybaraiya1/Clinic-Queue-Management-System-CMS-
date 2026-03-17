import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './PatientStyles.css';

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      try {
        const data = await api.getMyReports();
        if (Array.isArray(data)) setReports(data);
      } catch (err) {
        console.warn("API Error:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  return (
    <div className="patient-page-container">
      <h2 className="patient-page-title">My Reports</h2>
      
      {loading ? (
        <div className="card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', margin: 0 }}>
            Loading reports...
          </p>
        </div>
      ) : reports.length > 0 ? (
        <div className="card" style={{ padding: '2rem' }}>
          <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-main)', margin: 0 }}>
            {reports.map(r => (
              <li key={r.id} style={{ marginBottom: '0.75rem' }}>
                <strong style={{ color: 'var(--primary)' }}>{r.date}</strong>: {r.summary}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="card" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', margin: 0 }}>
            You have no medical reports yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default MyReports;
