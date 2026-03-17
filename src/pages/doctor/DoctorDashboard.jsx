import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import './DoctorStyles.css';

const DoctorDashboard = () => {
  const [queue, setQueue] = useState([
    {
      id: 6, // Treating id as appointmentId for simplicity in the mockup structure
      token: '1',
      patientName: 'arjun pat',
      status: 'in_progress'
    }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchQueue = async () => {
      setLoading(true);
      try {
        const data = await api.getDoctorQueue();
        if (Array.isArray(data)) {
          setQueue(data);
        }
      } catch (err) {
        console.warn("API Error fetching doctor queue:", err.message);
        // Fallback: retain mock data
      } finally {
        setLoading(false);
      }
    };

    fetchQueue();
  }, []);

  return (
    <div className="doctor-page-container">
      <h2 className="doctor-page-title">Today's Queue</h2>
      
      <div className="card" style={{ padding: '2rem' }}>
        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading queue...</p>
        ) : (
          <table className="premium-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Patient</th>
                <th>Status</th>
                <th>Appointment ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{item.token}</td>
                  <td style={{ fontWeight: 500 }}>{item.patientName || item.patient_name || item.patient}</td>
                  <td>
                    <span className={`status-badge status-${item.status.toLowerCase()}`}>
                      {item.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>#{item.id || item.appointmentId || item.appointment_id}</td>
                  <td>
                    <div className="action-group">
                      <Link 
                        to={`/doctor/prescription?apptId=${item.id || item.appointmentId}`} 
                        className="btn"
                        style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary-dark)', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                      >
                        Add medicine
                      </Link>
                      <Link 
                        to={`/doctor/report?apptId=${item.id || item.appointmentId}`} 
                        className="btn"
                        style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)', border: '1px solid var(--border-light)', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                      >
                        Add report
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
              {queue.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    Your queue is currently empty.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
