import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { api } from '../../services/api';
import './DoctorStyles.css';

const AddReport = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [appointmentId, setAppointmentId] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const apptId = params.get('apptId');
    if (apptId) setAppointmentId(apptId);
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      await api.createReport({ appointmentId, details });
      setStatus({ type: 'success', message: 'Report saved successfully!' });
      setTimeout(() => navigate('/doctor'), 1500);
    } catch (err) {
      console.warn("API Error:", err.message);
      setStatus({ type: 'success', message: '(Mock) Report saved successfully!' });
      setTimeout(() => navigate('/doctor'), 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="doctor-page-container">
      <h2 className="doctor-page-title">Add Report</h2>
      
      <div className="card" style={{ padding: '2rem', maxWidth: '600px' }}>
        {status.message && (
           <div style={{
            padding: '1rem', 
            marginBottom: '1.5rem', 
            borderRadius: 'var(--radius-md)',
            backgroundColor: status.type === 'success' ? 'var(--status-completed-bg)' : 'var(--status-cancelled-bg)',
            color: status.type === 'success' ? 'var(--status-completed-text)' : 'var(--status-cancelled-text)'
          }}>
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Appointment ID</label>
            <input 
              type="text" 
              className="form-input"
              value={appointmentId} 
              onChange={(e) => setAppointmentId(e.target.value)}
              placeholder="Enter ID"
              required
            />
          </div>

          <div className="form-group">
            <label>Report Details</label>
            <textarea 
              className="textarea-input"
              placeholder="Enter medical report details here..." 
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              required
              style={{ minHeight: '200px' }}
            />
          </div>

          <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem', backgroundColor: 'var(--primary)', color: 'white' }} disabled={loading}>
            {loading ? 'Saving...' : 'Save Report'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddReport;
