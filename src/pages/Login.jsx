import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
const Login = ({ setAuthUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Real API integration
      const data = await api.login(email, password);
      
      // Assume API returns { token, role } or { token, user: { role } }
      let role = 'patient';
      if (data.role) {
        role = data.role.toLowerCase();
      } else if (data.user && data.user.role) {
        role = data.user.role.toLowerCase();
      }
      
      if (data.token) {
        localStorage.setItem('token', data.token);
        
        // Attempt to decode role from JWT token if the API didn't provide it directly
        if (!data.role && (!data.user || !data.user.role)) {
          try {
            const payload = JSON.parse(atob(data.token.split('.')[1]));
            if (payload.role) {
              role = payload.role.toLowerCase();
            }
          } catch (e) {
            console.warn("Could not parse role from JWT", e);
          }
        }
      }
      
      setAuthUser({ email, role });
      navigate(`/${role}`);

    } catch (err) {
      console.warn("API login failed", err);
      // Removed mock logic, only API allowed

      setError("Invalid email or password. API Login Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Clinic Queue</h2>
        <p className="login-subtitle">Sign in</p>
        
        {error && <div style={{color: 'red', marginBottom: '1rem', fontSize: '0.9rem'}}>{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
