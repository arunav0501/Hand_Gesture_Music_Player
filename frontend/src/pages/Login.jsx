import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="auth-wrapper">
      <div className="glass-panel auth-card">
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center', fontSize: '2rem' }}>Welcome Back</h2>
        <form onSubmit={(e) => { e.preventDefault(); navigate('/'); }}>
          <input type="text" placeholder="Username" className="input-field" required />
          <input type="password" placeholder="Password" className="input-field" required />
          
          <button type="submit" className="btn" style={{ width: '100%', marginBottom: '1rem', marginTop: '1rem' }}>
            <LogIn size={20} /> Login
          </button>
          
          <div style={{ textAlign: 'center', fontSize: '0.9rem', opacity: 0.8 }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--accent-color)' }}>Sign Up</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
