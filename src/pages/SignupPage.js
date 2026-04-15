import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
    const { signup } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', dob: '', address: '', username: '', password: '', gender: '' });
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

    const handleSubmit = async () => {
        setLoading(true);
        await new Promise(r => setTimeout(r, 1000));
        signup(form);
        setLoading(false);
        setSuccess(true);
        setTimeout(() => navigate('/home'), 2000);
    };

    const allFilled = Object.values(form).every(v => v.trim());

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
            maxWidth: '500px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(100,180,255,0.15)',
            borderRadius: '16px',
            padding: '3rem',
            backdropFilter: 'blur(20px)',
        },
        title: { fontSize: '1.5rem', marginBottom: '0.3rem', fontWeight: 400 },
        sub: { fontSize: '0.85rem', color: 'rgba(232,224,208,0.45)', marginBottom: '2rem', fontStyle: 'italic' },
        grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' },
        label: { display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'rgba(232,224,208,0.55)', marginBottom: '0.4rem', textTransform: 'uppercase' },
        input: {
            width: '100%',
            padding: '0.8rem 0.9rem',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(100,180,255,0.2)',
            borderRadius: '8px',
            color: '#e8e0d0',
            fontSize: '0.9rem',
            fontFamily: "'Georgia', serif",
            outline: 'none',
            marginBottom: '1rem',
            boxSizing: 'border-box',
        },
        select: {
            width: '100%',
            padding: '0.8rem 0.9rem',
            background: '#0d1b2a',
            border: '1px solid rgba(100,180,255,0.2)',
            borderRadius: '8px',
            color: '#e8e0d0',
            fontSize: '0.9rem',
            fontFamily: "'Georgia', serif",
            outline: 'none',
            marginBottom: '1rem',
            boxSizing: 'border-box',
        },
        btn: {
            width: '100%',
            padding: '0.9rem',
            background: (!allFilled || loading) ? 'rgba(26,111,196,0.3)' : 'linear-gradient(135deg, #1a6fc4, #0d4a8a)',
            border: 'none',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '1rem',
            fontFamily: "'Georgia', serif",
            cursor: (!allFilled || loading) ? 'not-allowed' : 'pointer',
            marginTop: '0.5rem',
            letterSpacing: '0.05em',
            transition: 'all 0.3s',
        },
        success: {
            textAlign: 'center',
            padding: '2rem',
        },
        checkCircle: {
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            margin: '0 auto 1.5rem',
            boxShadow: '0 0 40px rgba(34,197,94,0.4)',
        },
    };

    if (success) return (
        <div style={s.page}>
            <div style={{ ...s.card, textAlign: 'center' }}>
                <div style={s.checkCircle}>✓</div>
                <div style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>User Registered Successfully!</div>
                <div style={{ color: 'rgba(232,224,208,0.5)', fontSize: '0.9rem' }}>Redirecting you to your dashboard...</div>
            </div>
        </div>
    );

    return (
        <div style={s.page}>
            <div style={s.card}>
                <div style={s.title}>Create Account</div>
                <div style={s.sub}>Join Talk2SQL — query your databases in plain English</div>
                <div style={s.grid}>
                    {[['name', 'Full Name', 'text'], ['dob', 'Date of Birth', 'date']].map(([k, l, t]) => (
                        <div key={k}>
                            <label style={s.label}>{l}</label>
                            <input style={s.input} type={t} value={form[k]} onChange={handleChange(k)} placeholder={t === 'text' ? l : ''} />
                        </div>
                    ))}
                </div>
                <label style={s.label}>Address</label>
                <input style={s.input} value={form.address} onChange={handleChange('address')} placeholder="City, State" />
                <div style={s.grid}>
                    <div>
                        <label style={s.label}>Username</label>
                        <input style={s.input} value={form.username} onChange={handleChange('username')} placeholder="Choose username" />
                    </div>
                    <div>
                        <label style={s.label}>Password</label>
                        <input style={s.input} type="password" value={form.password} onChange={handleChange('password')} placeholder="Create password" />
                    </div>
                </div>
                <label style={s.label}>Gender</label>
                <select style={s.select} value={form.gender} onChange={handleChange('gender')}>
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer_not">Prefer not to say</option>
                </select>
                <button style={s.btn} onClick={handleSubmit} disabled={!allFilled || loading}>
                    {loading ? 'Registering...' : 'Create Account →'}
                </button>
                <Link to="/login" style={{ display: 'block', textAlign: 'center', marginTop: '1.2rem', color: '#64b4ff', fontSize: '0.85rem', textDecoration: 'none' }}>
                    Already have an account? Sign in
                </Link>
            </div>
        </div>
    );
}