import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DbConnectModal from '../components/DBConnectModal';

export default function HomePage() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const s = {
        page: {
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0a1a 0%, #0d1b2a 60%, #060d16 100%)',
            fontFamily: "'Georgia', serif",
            color: '#e8e0d0',
        },
        nav: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.2rem 3rem',
            background: 'rgba(10,10,26,0.9)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(100,180,255,0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
        },
        logo: { fontSize: '1.3rem', color: '#64b4ff', fontWeight: 700, letterSpacing: '0.08em' },
        navLinks: { display: 'flex', gap: '2rem', alignItems: 'center' },
        navLink: {
            background: 'none',
            border: 'none',
            color: 'rgba(232,224,208,0.6)',
            fontFamily: "'Georgia', serif",
            fontSize: '0.9rem',
            cursor: 'pointer',
            letterSpacing: '0.04em',
            padding: '0.3rem 0',
            transition: 'color 0.2s',
        },
        navLinkActive: { color: '#64b4ff', borderBottom: '1px solid #64b4ff' },
        userBadge: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
        },
        avatar: {
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #1a6fc4, #0d4a8a)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.85rem',
            fontWeight: 600,
        },
        logoutBtn: {
            padding: '0.4rem 1rem',
            background: 'transparent',
            border: '1px solid rgba(255,100,100,0.3)',
            borderRadius: '4px',
            color: 'rgba(255,150,150,0.8)',
            fontFamily: "'Georgia', serif",
            fontSize: '0.8rem',
            cursor: 'pointer',
            transition: 'all 0.2s',
        },
        hero: {
            textAlign: 'center',
            padding: '5rem 2rem 3rem',
            maxWidth: '700px',
            margin: '0 auto',
        },
        greeting: { fontSize: '0.85rem', color: '#64b4ff', letterSpacing: '0.12em', marginBottom: '1rem' },
        h1: { fontSize: '2.8rem', fontWeight: 400, marginBottom: '1rem', lineHeight: 1.2 },
        sub: { color: 'rgba(232,224,208,0.55)', fontSize: '1.05rem', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '2.5rem' },
        startBtn: {
            padding: '1.1rem 3rem',
            background: 'linear-gradient(135deg, #1a6fc4, #0d4a8a)',
            border: 'none',
            borderRadius: '8px',
            color: '#fff',
            fontSize: '1.1rem',
            fontFamily: "'Georgia', serif",
            cursor: 'pointer',
            letterSpacing: '0.05em',
            boxShadow: '0 8px 35px rgba(26,111,196,0.5)',
            transition: 'all 0.3s',
            animation: 'pulse 3s ease-in-out infinite',
        },
        section: { padding: '4rem 3rem', maxWidth: '1100px', margin: '0 auto' },
        sectionTitle: { fontSize: '1.8rem', fontWeight: 400, marginBottom: '0.5rem' },
        sectionLine: { width: '60px', height: '2px', background: 'linear-gradient(90deg, #1a6fc4, transparent)', marginBottom: '2.5rem' },
        howGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' },
        howCard: {
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(100,180,255,0.1)',
            borderRadius: '12px',
            padding: '1.8rem',
        },
        stepNum: { fontSize: '2rem', color: 'rgba(100,180,255,0.3)', fontWeight: 700, marginBottom: '0.5rem' },
        stepTitle: { fontSize: '1rem', color: '#64b4ff', marginBottom: '0.5rem', fontWeight: 600 },
        stepDesc: { fontSize: '0.88rem', color: 'rgba(232,224,208,0.55)', lineHeight: 1.6 },
        historyItem: {
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem 1.5rem',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(100,180,255,0.08)',
            borderRadius: '8px',
            marginBottom: '0.8rem',
            cursor: 'pointer',
            transition: 'all 0.2s',
        },
        contactGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' },
        contactText: { color: 'rgba(232,224,208,0.6)', lineHeight: 1.8, fontSize: '0.95rem' },
        contactDetail: { display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'rgba(232,224,208,0.7)' },
        divider: { height: '1px', background: 'linear-gradient(90deg, transparent, rgba(100,180,255,0.15), transparent)', margin: '0' },
    };

    const dummyHistory = [
        { q: 'Show all flights from Mumbai to Delhi last month', db: 'Flight DB', time: '2 hrs ago', status: '✓' },
        { q: 'List top 5 highest paid employees in Engineering dept', db: 'Employee DB', time: 'Yesterday', status: '✓' },
        { q: 'Count concerts by venue in 2024', db: 'Concert DB', time: '3 days ago', status: '✓' },
        { q: 'Students enrolled in more than 3 courses this semester', db: 'University DB', time: '1 week ago', status: '✓' },
    ];

    return (
        <div style={s.page}>
            <style>{`@keyframes pulse{0%,100%{box-shadow:0 8px 35px rgba(26,111,196,0.5)}50%{box-shadow:0 8px 50px rgba(26,111,196,0.8)}}`}</style>

            <nav style={s.nav}>
                <div style={s.logo}>TALK2SQL</div>
                <div style={s.navLinks}>
                    {['home', 'how-it-works', 'history', 'about', 'contact'].map(sec => (
                        <button key={sec} style={{ ...s.navLink, ...(activeSection === sec ? s.navLinkActive : {}) }}
                            onClick={() => { setActiveSection(sec); document.getElementById(sec)?.scrollIntoView({ behavior: 'smooth' }); }}>
                            {sec.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                        </button>
                    ))}
                </div>
                <div style={s.userBadge}>
                    <div style={s.avatar}>{user?.username?.[0]?.toUpperCase()}</div>
                    <span style={{ fontSize: '0.85rem', color: 'rgba(232,224,208,0.6)' }}>{user?.username}</span>
                    <button style={s.logoutBtn} onClick={() => { logout(); navigate('/'); }}>Logout</button>
                </div>
            </nav>

            {/* Hero / Start Session */}
            <div id="home" style={s.hero}>
                <div style={s.greeting}>WELCOME BACK, {user?.username?.toUpperCase()}</div>
                <h1 style={s.h1}>Your database,<br />now speaks English.</h1>
                <p style={s.sub}>Connect any MySQL, PostgreSQL, or SQLite database and ask questions in plain language. Our AI agents handle the rest.</p>
                <button style={s.startBtn} onClick={() => setShowModal(true)}>
                    ⚡ Start Session
                </button>
            </div>

            <div style={s.divider} />

            {/* How it works */}
            <div id="how-it-works" style={s.section}>
                <div style={s.sectionTitle}>How It Works</div>
                <div style={s.sectionLine} />
                <div style={s.howGrid}>
                    {[
                        ['01', 'Connect Your Database', 'Paste your database connection URL. Talk2SQL auto-configures the schema with zero manual setup.'],
                        ['02', 'Ask in Plain English', 'Type your question naturally — like "Show me top 10 customers by revenue this quarter."'],
                        ['03', 'Agents Reason & Plan', 'Six specialized AI agents analyse your question, inspect the schema, plan the query logic, and validate it.'],
                        ['04', 'Get Verified Results', 'The system executes the query, validates the output against your database, and delivers accurate results.'],
                    ].map(([n, t, d]) => (
                        <div key={n} style={s.howCard}>
                            <div style={s.stepNum}>{n}</div>
                            <div style={s.stepTitle}>{t}</div>
                            <div style={s.stepDesc}>{d}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={s.divider} />

            {/* History */}
            <div id="history" style={s.section}>
                <div style={s.sectionTitle}>Query History</div>
                <div style={s.sectionLine} />
                {dummyHistory.map((h, i) => (
                    <div key={i} style={s.historyItem}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(100,180,255,0.06)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}>
                        <span style={{ color: '#22c55e', fontSize: '1rem' }}>{h.status}</span>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '0.9rem', marginBottom: '0.2rem' }}>{h.q}</div>
                            <div style={{ fontSize: '0.75rem', color: 'rgba(232,224,208,0.4)' }}>{h.db} · {h.time}</div>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: '#64b4ff' }}>View →</span>
                    </div>
                ))}
            </div>

            <div style={s.divider} />

            {/* About */}
            <div id="about" style={s.section}>
                <div style={s.sectionTitle}>About Talk2SQL</div>
                <div style={s.sectionLine} />
                <div style={{ ...s.contactGrid, gridTemplateColumns: '1fr 1fr' }}>
                    <div>
                        <p style={s.contactText}>
                            Talk2SQL was built by students at VESIT Mumbai as a research project in Agentic AI. It addresses a real problem faced by small business owners and managers: <em>they have the data, but not the SQL skills to query it.</em>
                        </p>
                        <p style={s.contactText}>
                            Our 6-agent architecture decomposes the complex NL-to-SQL problem into manageable, verifiable steps — achieving 83.3% execution accuracy and ~95% semantic correctness on standard benchmarks, at just $0.08 per query.
                        </p>
                    </div>
                    <div>
                        {[['🎓', 'Research-backed system evaluated on Spider benchmark datasets'],
                        ['🔒', 'Your database credentials are never stored — session only'],
                        ['⚡', 'Sub-6 second response time with automatic self-correction'],
                        ['💡', 'No SQL knowledge required — built for business users']].map(([icon, text]) => (
                            <div key={text} style={{ display: 'flex', gap: '1rem', marginBottom: '1.2rem', alignItems: 'flex-start' }}>
                                <span style={{ fontSize: '1.1rem', marginTop: '0.1rem' }}>{icon}</span>
                                <span style={{ fontSize: '0.9rem', color: 'rgba(232,224,208,0.65)', lineHeight: 1.6 }}>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div style={s.divider} />

            {/* Contact */}
            <div id="contact" style={s.section}>
                <div style={s.sectionTitle}>Contact Us</div>
                <div style={s.sectionLine} />
                <div style={s.contactGrid}>
                    <div>
                        <div style={s.contactDetail}><span>📧</span> 2022.kshitij.hundre@ves.ac.in</div>
                        <div style={s.contactDetail}><span>📧</span> 2022.aditya.raorane@ves.ac.in</div>
                        <div style={s.contactDetail}><span>🏫</span> Dept. of IT, VESIT Mumbai</div>
                        <div style={s.contactDetail}><span>🐙</span> github.com/AdityaRaorane22/Talk2SQL</div>
                    </div>
                    <div>
                        <p style={{ ...s.contactText, fontSize: '0.9rem' }}>
                            Have feedback, found a bug, or want to collaborate? We'd love to hear from you. This is an academic project and we're actively improving it.
                        </p>
                    </div>
                </div>
            </div>

            {showModal && <DbConnectModal onClose={() => setShowModal(false)} onConnect={() => { setShowModal(false); navigate('/chat'); }} />}
        </div>
    );
}