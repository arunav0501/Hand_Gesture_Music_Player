import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, ShieldAlert, ShieldCheck } from 'lucide-react';

const Signup = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const calculateStrength = (pwd) => {
    let strength = 0;
    if (pwd.length > 5) strength += 1;
    if (pwd.length > 8) strength += 1;
    if (/[A-Z]/.test(pwd)) strength += 1;
    if (/[0-9]/.test(pwd)) strength += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) strength += 1;
    return strength;
  };

  const strength = calculateStrength(password);
  
  let strengthText = 'Weak';
  let strengthColor = '#ff4d4d'; // red
  let width = '33%';

  if (strength >= 3 && strength < 5) {
    strengthText = 'Medium';
    strengthColor = '#ffb703'; // yellow
    width = '66%';
  } else if (strength >= 5) {
    strengthText = 'Strong';
    strengthColor = '#00cc66'; // green
    width = '100%';
  }

  return (
    <div className="auth-wrapper">
      <div className="glass-panel auth-card">
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center', fontSize: '2rem' }}>Join the Vibe.</h2>
        <form onSubmit={(e) => { e.preventDefault(); navigate('/'); }}>
          <input type="text" placeholder="Username" className="input-field" required />
          <input type="email" placeholder="Email" className="input-field" required />
          <input 
            type="password" 
            placeholder="Password" 
            className="input-field" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
            style={{ marginBottom: '0.5rem' }}
          />
          
          {password.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.8, marginBottom: '0.2rem' }}>
                <span>Password Strength</span>
                <span style={{ color: strengthColor, fontWeight: 'bold' }}>{strengthText}</span>
              </div>
              <div style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.1)', height: '4px', borderRadius: '2px' }}>
                <div className="password-strength" style={{ width, backgroundColor: strengthColor, height: '100%' }}></div>
              </div>
            </div>
          )}

          <button type="submit" className="btn" style={{ width: '100%', marginBottom: '1rem' }}>
            {strength >= 5 ? <ShieldCheck size={20} /> : (strength >= 3 ? <Shield size={20} /> : <ShieldAlert size={20} />)}
            Sign Up
          </button>
          
          <div style={{ textAlign: 'center', fontSize: '0.9rem', opacity: 0.8 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--accent-color)' }}>Login Here</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
