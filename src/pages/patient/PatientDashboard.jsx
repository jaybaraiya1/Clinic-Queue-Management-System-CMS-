import { Link } from 'react-router-dom';
import './PatientStyles.css';

const PatientDashboard = () => {
  return (
    <div className="patient-page-container">
      <h2 className="patient-page-title">Welcome patient</h2>

      <div className="card" style={{ padding: '2rem' }}>
        <p style={{ color: 'var(--text-main)', fontSize: '1.05rem', marginBottom: '0.5rem' }}>Here are your quick links to navigate around!</p>

        <div className="dashboard-actions">
          <Link to="/patient/book" className="btn" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
            Book Appointment
          </Link>
          <Link to="/patient/appointments" className="btn" style={{ backgroundColor: 'white', color: 'var(--primary)', border: '1px solid var(--primary)' }}>
            My Appointments
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
