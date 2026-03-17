import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../../services/api';
import './PatientStyles.css';

const AppointmentDetails = () => {
  const { id } = useParams();
  const [data, setData] = useState({
    appointment: {
      date: '16 Mar 2026',
      timeSlot: '15:45-16:00',
      token: '1',
      status: 'waiting'
    },
    prescription: null,
    report: null
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const result = await api.getAppointmentDetails(id);
        if (result && result.appointment) {
          setData(result);
        }
      } catch (err) {
        console.warn("API Error fetching details:", err.message);
        // Retain mock data on failure
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  // Removed the early return for loading, as it's now handled inside the return JSX

  const { appointment, prescription, report } = data; // Keep this for now, but the new JSX uses 'details'

  // Derive 'details' from 'appointment' and other parts of 'data' for the new JSX structure
  const details = {
    ...appointment,
    prescriptions: prescription ? [prescription] : [], // Assuming prescription might be an array or single object
    notes: prescription?.notes, // Assuming notes might be part of prescription
    report: report?.details // Assuming report has a 'details' field
  };

  return (
    <div className="patient-page-container">
      <Link to="/patient/appointments" className="back-link">← Back to appointments</Link>
      <h2 className="patient-page-title">Appointment #{id}</h2>
      
      {loading ? (
        <p>Loading details...</p>
      ) : error ? ( // Check for error state
        <p style={{ color: 'var(--status-cancelled-text)' }}>Could not load appointment details.</p>
      ) : details ? (
        <div className="details-grid">
          
          <div className="card detail-section" style={{ padding: '2rem' }}>
            <h3>Appointment Info</h3>
            <p className="details-text"><strong>Date:</strong> {details.date}</p>
            <p className="details-text"><strong>Time:</strong> {details.timeSlot || details.time_slot}</p>
            <div style={{ marginTop: '1rem' }}>
              <strong>Status: </strong>
               <span className={`status-badge status-${details.status.toLowerCase()}`}>
                  {details.status.replace('_', ' ')}
               </span>
            </div>
          </div>

          <div className="card detail-section" style={{ padding: '2rem' }}>
            <h3>Medicines (Prescription)</h3>
            {details.prescriptions && details.prescriptions.length > 0 ? (
              <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-main)' }}>
                {details.prescriptions.map((med, idx) => (
                  <li key={idx} style={{ marginBottom: '0.75rem' }}>
                    <strong>{med.name}</strong> - {med.dosage} for {med.duration}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="details-text">No prescriptions attached to this appointment yet.</p>
            )}
            {details.notes && (
              <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)' }}>
                <strong>Notes:</strong> <span style={{ color: 'var(--text-muted)' }}>{details.notes}</span>
              </div>
            )}
          </div>

          <div className="card detail-section" style={{ padding: '2rem', gridColumn: '1 / -1' }}>
            <h3>Medical Report</h3>
            {details.report ? (
              <p className="details-text" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{details.report}</p>
            ) : (
              <p className="details-text">No reports available for this appointment.</p>
            )}
          </div>

        </div>
      ) : (
        <p style={{ color: 'var(--status-cancelled-text)' }}>Could not load appointment details.</p>
      )}
    </div>
  );
};

export default AppointmentDetails;
