import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import './PatientStyles.css';

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      date: '16 Mar 2026',
      timeSlot: '15:45-16:00',
      token: '1',
      status: 'waiting'
    }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        const data = await api.getMyAppointments();
        if (Array.isArray(data) && data.length > 0) {
          setAppointments(data);
        }
      } catch (err) {
        console.warn("API Error fetching appointments:", err.message);
        // Using initial mock data
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div className="patient-page-container">
      <h2 className="patient-page-title">My Appointments</h2>
      
      <div className="patient-card">
        {loading ? (
          <p>Loading appointments...</p>
        ) : (
          <table className="premium-table">
            <thead>
              <tr>
                <th>Appointment Number</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt.id}>
                  <td style={{ fontWeight: 500 }}>#{appt.id || appt.appointmentNumber || appt.appointment_number}</td>
                  <td>
                    {appt.date} {appt.timeSlot || appt.time_slot}
                  </td>
                  <td>
                    <span className={`status-badge status-${appt.status.toLowerCase()}`}>
                      {appt.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td>
                    <Link to={`/patient/appointments/${appt.id}`} style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem' }}>
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
              {appointments.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>You have no appointments.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;
