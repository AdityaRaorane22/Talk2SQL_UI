import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async () => {
        setError('');
        setLoading(true);
        await new Promise(r => setTimeout(r, 800));
        const ok = login(username, password);
        setLoading(false);
        if (ok) navigate('/home');
        else setError('Invalid credentials. Use admin / admin');
    };

    const s = {
        page: {
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0a1a 0%, #0d1b2a 60%, #060d16 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Georgia', serif",
            color: '#e8e0d0',
            padding: '2rem',
        },
        card: {
            width: '100%',
            maxWidth: '440px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(100,180,255,0.15)',
            borderRadius: '16px',
            padding: '3rem',
            backdropFilter: 'blur(20px)',
        },
        logo: { fontSize: '1.4rem', color: '#64b4ff', marginBottom: '0.5rem', fontWeight: 700, letterSpacing: '0.08em' },
        logoSub: { fontSize: '0.8rem', color: 'rgba(232,224,208,0.4)', letterSpacing: '0.12em', marginBottom: '2.5rem' },
        label: { display: 'block', fontSize: '0.78rem', letterSpacing: '0.1em', color: 'rgba(232,224,208,0.6)', marginBottom: '0.5rem', textTransform: 'uppercase' },
        input: {
            width: '100%',
            padding: '0.85rem 1rem',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(100,180,255,0.2)',
            borderRadius: '8px',
            color: '#e8e0d0',
            fontSize: '0.95rem',
            fontFamily: "'Georgia', serif",
            outline: 'none',
            marginBottom: '1.2rem',
            boxSizing: 'border-box',
            transition: 'border-color 0.2s',
        },
        btn: {
            width: '100%',
            padding: '0.9rem',
            background: loading ? 'rgba(26,111,196,0.5)' : 'linear-gradient(135deg, #1a6fc4, #0d4a8a)',
            border: 'none',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '1rem',
            fontFamily: "'Georgia', serif",
            cursor: loading ? 'not-allowed' : 'pointer',
            letterSpacing: '0.05em',
            boxShadow: '0 6px 25px rgba(26,111,196,0.4)',
            transition: 'all 0.3s',
            marginTop: '0.5rem',
        },
        error: { color: '#ff6b6b', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' },
        link: { display: 'block', textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'rgba(232,224,208,0.5)' },
        hint: { fontSize: '0.78rem', color: 'rgba(100,180,255,0.5)', textAlign: 'center', marginTop: '1rem', fontStyle: 'italic' },
    };

    return (
        <div style={s.page}>
            <div style={s.card}>
                <div style={s.logo}>TALK2SQL</div>
                <div style={s.logoSub}>INTELLIGENT DATABASE QUERYING</div>
                <label style={s.label}>Username</label>
                <input style={s.input} value={username} onChange={e => setUsername(e.target.value)}
                    placeholder="Enter username"
                    onFocus={e => e.target.style.borderColor = 'rgba(100,180,255,0.6)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(100,180,255,0.2)'}
                />
                <label style={s.label}>Password</label>
                <input style={s.input} type="password" value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="Enter password"
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    onFocus={e => e.target.style.borderColor = 'rgba(100,180,255,0.6)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(100,180,255,0.2)'}
                />
                {error && <div style={s.error}>{error}</div>}
                <button style={s.btn} onClick={handleLogin} disabled={loading}>
                    {loading ? 'Authenticating...' : 'Sign In →'}
                </button>
                <div style={s.hint}>Demo: username = admin, password = admin</div>
                <Link to="/signup" style={{ ...s.link, color: '#64b4ff', textDecoration: 'none' }}>
                    Don't have an account? Sign up
                </Link>
                <Link to="/" style={{ ...s.link, textDecoration: 'none' }}>← Back to home</Link>
            </div>
        </div>
    );
}