import { useState, useEffect } from 'react';
import { api } from '../../services/api';
import './AdminStyles.css';

const ClinicUsers = () => {
  const [users, setUsers] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'Patient', phone: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await api.getUsers();
      if (Array.isArray(data)) {
        setUsers(data);
      }
    } catch (err) {
      console.warn('Using mock users data. API Error:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role.toLowerCase()
      };
      await api.createUser(payload);
      // Reset form on success and refresh list
      setFormData({ name: '', email: '', password: '', role: 'Patient', phone: '' });
      await fetchUsers();
      alert('User added successfully');
    } catch (err) {
      console.error('API Error:', err.message);
      setError('Failed to create user on backend: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const roleColors = {
    Patient: '#e6f4f1',
    Receptionist: '#dcf0f9',
    Doctor: '#fdeae6',
    Admin: '#f0e6f9'
  };

  const roleTextColors = {
    Patient: '#2f8776',
    Receptionist: '#2b7ca8',
    Doctor: '#b04a3e',
    Admin: '#7142a8'
  };

  return (
    <div className="admin-page-container">
      <h2 className="admin-page-title">Users in this clinic</h2>
      
      <div className="card add-user-section" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h3 className="section-title">Add New User</h3>
        {error && <div style={{ color: 'var(--status-cancelled-text)', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}
        
        <form onSubmit={handleSubmit} className="add-user-form">
          <div className="form-group">
            <label>Name</label>
            <input 
              type="text" 
              name="name"
              className="form-input"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g. John Doe"
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g. john@clinic.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="e.g. securePass123"
              required
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select 
              name="role"
              className="form-input"
              value={formData.role}
              onChange={handleInputChange}
            >
              <option value="Patient">Patient</option>
              <option value="Receptionist">Receptionist</option>
              <option value="Doctor">Doctor</option>
            
            </select>
          </div>
          <button type="submit" className="btn" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary-dark)' }} disabled={submitting}>
            {submitting ? 'Adding...' : 'Add User'}
          </button>
        </form>
      </div>

      <div className="card users-list-section" style={{ padding: '2rem' }}>
        {loading && users.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>Loading users...</p>
        ) : (
          <table className="premium-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td style={{ fontWeight: 500 }}>{user.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{user.email}</td>
                  <td>
                    <span 
                      className="badge"
                      style={{
                        backgroundColor: 
                          user.role.toLowerCase() === 'admin' ? '#ffe4e6' : 
                          user.role.toLowerCase() === 'doctor' ? '#d1fae5' : 
                          user.role.toLowerCase() === 'receptionist' ? '#dbeafe' : '#f1f5f9',
                        color: 
                          user.role.toLowerCase() === 'admin' ? '#e11d48' : 
                          user.role.toLowerCase() === 'doctor' ? '#047857' : 
                          user.role.toLowerCase() === 'receptionist' ? '#1d4ed8' : '#475569'
                      }}
                    >
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ClinicUsers;
