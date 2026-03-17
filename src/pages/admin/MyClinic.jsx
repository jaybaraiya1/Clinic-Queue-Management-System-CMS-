import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './AdminStyles.css';

const MyClinic = () => {
  const [clinic, setClinic] = useState({
    name: 'Student 1 Clinic',
    code: 'CLINIC-402',
    userCount: 8,
    appointmentCount: 5
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClinicData = async () => {
      setLoading(true);
      try {
        const data = await api.getClinic();
        setClinic({
          name: data.name || clinic.name,
          code: data.code || clinic.code,
          userCount: data.users_count || clinic.userCount,
          appointmentCount: data.appointments_count || clinic.appointmentCount
        });
      } catch (err) {
        // Fallback to mock data on error so UI still shows for demo
        console.warn('Using mock data for clinic. API Error:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClinicData();
  }, []);

  return (
    <div className="admin-page-container">
      <h2 className="admin-page-title">My Clinic</h2>

      {loading ? (
        <p>Loading clinic data...</p>
      ) : (
        <div className="card" style={{ padding: '2rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '0.5rem', color: 'var(--text-main)' }}>Clinic Details</h3>
          <p style={{ color: 'var(--text-muted)' }}>Code: <strong style={{ color: 'var(--text-main)' }}>{clinic.code}</strong></p>

          <div className="clinic-stats-grid">
            <div className="stat-card card" style={{ boxShadow: 'none', backgroundColor: 'var(--bg-main)' }}>
              <span className="stat-label">Users</span>
              <span className="stat-value">{clinic.userCount}</span>
            </div>
            <div className="stat-card card" style={{ boxShadow: 'none', backgroundColor: 'var(--bg-main)' }}>
              <span className="stat-label">Appointments</span>
              <span className="stat-value">{clinic.appointmentCount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyClinic;
