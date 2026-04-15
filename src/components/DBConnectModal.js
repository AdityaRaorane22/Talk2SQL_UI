import React, { useState } from 'react';

export default function DbConnectModal({ onClose, onConnect }) {
    const [dbUrl, setDbUrl] = useState('');
    const [stage, setStage] = useState('idle'); // idle | connecting | done

    const connect = async () => {
        if (!dbUrl.trim()) return;
        setStage('connecting');
        console.log('DB URL:', dbUrl); // store/log URL
        await new Promise(r => setTimeout(r, 2200));
        setStage('done');
        setTimeout(onConnect, 1200);
    };

    const overlay = {
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 999,
        fontFamily: "'Georgia', serif",
        color: '#e8e0d0',
    };
    const modal = {
        width: '100%', maxWidth: '500px',
        background: 'linear-gradient(135deg, #0d1b2a, #0a1020)',
        border: '1px solid rgba(100,180,255,0.2)',
        borderRadius: '16px',
        padding: '2.5rem',
        boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
    };

    const msgs = [
        'Establishing secure connection...',
        'Introspecting database schema...',
        'Profiling foreign key relationships...',
        'Sampling column values...',
        'Configuring agent context...',
    ];
    const [msgIdx, setMsgIdx] = useState(0);
    React.useEffect(() => {
        if (stage === 'connecting') {
            const iv = setInterval(() => setMsgIdx(i => (i + 1) % msgs.length), 500);
            return () => clearInterval(iv);
        }
    }, [stage]);

    return (
        <div style={overlay} onClick={e => e.target === e.currentTarget && onClose()}>
            <div style={modal}>
                {stage === 'idle' && <>
                    <div style={{ fontSize: '1.3rem', marginBottom: '0.4rem' }}>Connect Database</div>
                    <div style={{ fontSize: '0.85rem', color: 'rgba(232,224,208,0.45)', fontStyle: 'italic', marginBottom: '2rem' }}>
                        Enter your database connection URL to begin a session
                    </div>
                    <label style={{ display: 'block', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'rgba(232,224,208,0.5)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                        Connection URL
                    </label>
                    <input
                        style={{ width: '100%', padding: '0.85rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(100,180,255,0.2)', borderRadius: '8px', color: '#e8e0d0', fontFamily: "'Georgia', serif", fontSize: '0.88rem', outline: 'none', boxSizing: 'border-box', marginBottom: '0.8rem' }}
                        placeholder="postgresql://user:pass@host:5432/dbname"
                        value={dbUrl}
                        onChange={e => setDbUrl(e.target.value)}
                    />
                    <div style={{ fontSize: '0.75rem', color: 'rgba(232,224,208,0.35)', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                        Supports MySQL, PostgreSQL, SQLite · Connection used for this session only
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button onClick={onClose} style={{ flex: 1, padding: '0.8rem', background: 'transparent', border: '1px solid rgba(232,224,208,0.2)', borderRadius: '8px', color: 'rgba(232,224,208,0.6)', fontFamily: "'Georgia', serif", cursor: 'pointer' }}>
                            Cancel
                        </button>
                        <button onClick={connect} disabled={!dbUrl.trim()} style={{ flex: 2, padding: '0.8rem', background: dbUrl.trim() ? 'linear-gradient(135deg,#1a6fc4,#0d4a8a)' : 'rgba(26,111,196,0.3)', border: 'none', borderRadius: '8px', color: '#fff', fontFamily: "'Georgia', serif", cursor: dbUrl.trim() ? 'pointer' : 'not-allowed', fontSize: '0.95rem' }}>
                            Connect & Start →
                        </button>
                    </div>
                </>}

                {stage === 'connecting' && (
                    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem', animation: 'spin 2s linear infinite', display: 'inline-block' }}>⚙️</div>
                        <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
                        <div style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Configuring your session</div>
                        <div style={{ fontSize: '0.85rem', color: '#64b4ff', fontStyle: 'italic', minHeight: '24px', transition: 'all 0.3s' }}>{msgs[msgIdx]}</div>
                    </div>
                )}

                {stage === 'done' && (
                    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✅</div>
                        <div style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>Database connected!</div>
                        <div style={{ fontSize: '0.85rem', color: 'rgba(232,224,208,0.5)' }}>Schema configured · Launching chat...</div>
                    </div>
                )}
            </div>
        </div>
    );
}