import React, { useState } from 'react';
import "./App.css"
const AUTH_URL = import.meta.env.VITE_APP_AUTH_URL || 'http://localhost:4000';
const USER_URL = import.meta.env.VITE_APP_USER_URL || 'http://localhost:5000';

export default function App() {
  const [view, setView] = useState('login'); // login | signup | profile | forgot
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [message, setMessage] = useState('');
  const [profile, setProfile] = useState(null);

  const handleSignup = async () => {
    setMessage('');
    try {
      const res = await fetch(`${AUTH_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.message || 'Signup failed');
      setMessage('Signup ok. Please login.');
      setView('login');
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleLogin = async () => {
    setMessage('');
    try {
      const res = await fetch(`${AUTH_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.message || 'Login failed');
      setToken(j.token);
      localStorage.setItem('token', j.token);
      setMessage('Login successful');
      setView('profile');
      await fetchProfile(j.token);
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleForgot = async () => {
    setMessage('');
    try {
      const res = await fetch(`${AUTH_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const j = await res.json();
      setMessage(j.message || 'If account exists, reset link printed on server logs.');
    } catch (err) {
      setMessage(err.message);
    }
  };

  const fetchProfile = async (tok) => {
    setMessage('');
    try {
      const res = await fetch(`${USER_URL}/user/profile`, {
        headers: { Authorization: `Bearer ${tok || token}` }
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.message || 'Failed to fetch profile');
      setProfile(j.user);
    } catch (err) {
      setMessage(err.message);
      setProfile(null);
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('token');
    setProfile(null);
    setView('login');
    setMessage('Logged out');
  };

  return (
    <div className="container">
      <h2>{view === 'login' ? 'Login' : view === 'signup' ? 'Sign up' : view === 'forgot' ? 'Forgot Password' : 'Profile'}</h2>

      {message && <div className="small" style={{marginBottom:10}}>{message}</div>}

      {(view === 'login' || view === 'signup' || view === 'forgot') && (
        <>
          {view === 'signup' && <>
            <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          </>}
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          {(view !== 'forgot') && <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />}
          {view === 'login' && <button onClick={handleLogin}>Login</button>}
          {view === 'signup' && <button onClick={handleSignup}>Create account</button>}
          {view === 'forgot' && <button onClick={handleForgot}>Request reset</button>}
          <div style={{display:'flex', justifyContent:'space-between', marginTop:8}}>
            {view !== 'signup' && <button onClick={()=>setView('signup')}>Go to Signup</button>}
            {view !== 'login' && <button onClick={()=>setView('login')}>Go to Login</button>}
            <button onClick={()=>setView('forgot')}>Forgot?</button>
          </div>
        </>
      )}

      {view === 'profile' && (
        <>
          {!profile && <div>Loading profile... <button onClick={()=>fetchProfile()}>Retry</button></div>}
          {profile && <>
            <div><strong>Name:</strong> {profile.name}</div>
            <div><strong>Email:</strong> {profile.email}</div>
            <div style={{marginTop:10}}>
              <button onClick={handleLogout}>Logout</button>
            </div>
          </>}
        </>
      )}

      <hr />
      <div className="small">AUTH_URL: {AUTH_URL}</div>
      <div className="small">USER_URL: {USER_URL}</div>
    </div>
  );
}
