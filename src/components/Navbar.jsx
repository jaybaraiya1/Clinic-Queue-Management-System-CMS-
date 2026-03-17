import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ clinicName, role, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-brand">Clinic Queue</h1>
        {clinicName && <span className="clinic-name">{clinicName}</span>}
        {role && <span className="role-badge">{role}</span>}
      </div>
      <div className="navbar-right">
        {role === 'admin' && (
          <>
            <Link to="/admin" className="nav-link">My Clinic</Link>
            <Link to="/admin/users" className="nav-link">Users</Link>
          </>
        )}
        {role === 'patient' && (
          <>
            <Link to="/patient" className="nav-link">Dashboard</Link>
            <Link to="/patient/book" className="nav-link">Book Appointment</Link>
            <Link to="/patient/appointments" className="nav-link">My Appointments</Link>
            <Link to="/patient/prescriptions" className="nav-link">My Prescriptions</Link>
            <Link to="/patient/reports" className="nav-link">My Reports</Link>
          </>
        )}
        {role === 'receptionist' && (
          <>
            <Link to="/receptionist" className="nav-link">Queue (manage)</Link>
            <Link to="/receptionist/tv" className="nav-link">TV display</Link>
          </>
        )}
        {role === 'doctor' && (
          <>
            <Link to="/doctor" className="nav-link">Today's Queue</Link>
            <Link to="/doctor/prescription" className="nav-link">Add Prescription</Link>
            <Link to="/doctor/report" className="nav-link">Add Report</Link>
          </>
        )}
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
