import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './ReceptionistStyles.css';

const ManageQueue = () => {
  const [date, setDate] = useState('2026-03-16'); // Default mock date matching image
  const [queue, setQueue] = useState([
    {
      id: 1,
      token: '1',
      patientName: 'arjun pat',
      phone: '—',
      timeSlot: '15:45-16:00',
      status: 'waiting'
    }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchQueue(date);
  }, [date]);

  const fetchQueue = async (selectedDate) => {
    setLoading(true);
    try {
      const data = await api.getDailyQueue(selectedDate);
      if (Array.isArray(data)) {
        setQueue(data);
      }
    } catch (err) {
      console.warn("API Error fetching queue:", err.message);
      // Fallback: retain mock data
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      // Optimistic update for smooth UI
      setQueue(prev => prev.map(item => 
        item.id === id ? { ...item, status: newStatus } : item
      ));

      await api.updateQueueStatus(id, { status: newStatus });
      
    } catch (err) {
      console.error("Failed to update status", err);
      // Rollback logic could go here
      alert("Failed to update queue status on server.");
      fetchQueue(date);
    }
  };

  return (
    <div className="receptionist-page-container">
      <h2 className="receptionist-page-title">Queue Management</h2>
      
      <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem 2rem' }}>
        <div className="queue-controls">
          <label className="date-picker-label">Select Date:</label>
          <input 
            type="date" 
            className="form-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ minWidth: '200px', marginBottom: 0 }}
          />
        </div>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading queue...</p>
        ) : (
          <table className="premium-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Patient</th>
                <th>Phone</th>
                <th>Time slot</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((item) => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{item.token}</td>
                  <td style={{ fontWeight: 500 }}>{item.patientName || item.patient_name || item.patient}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{item.phone || '—'}</td>
                  <td>{item.timeSlot || item.time_slot}</td>
                  <td>
                    <span className={`status-badge status-${item.status.toLowerCase()}`}>
                      {item.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td>
                    <div className="action-btn-group">
                      <button 
                        className="queue-action-btn btn-progress"
                        onClick={() => handleStatusChange(item.id, 'in_progress')}
                      >
                        In progress
                      </button>
                      <button 
                        className="queue-action-btn btn-skip"
                        onClick={() => handleStatusChange(item.id, 'skipped')}
                      >
                        Skip
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {queue.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    No queue found for this date.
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

export default ManageQueue;
