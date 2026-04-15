import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 10 + 8,
    delay: Math.random() * 5,
}));

export default function LandingPage() {
    const navigate = useNavigate();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setTimeout(() => setVisible(true), 100);
    }, []);

    const styles = {
        page: {
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0a0a1a 0%, #0d1b2a 40%, #0a1628 70%, #060d16 100%)',
            fontFamily: "'Georgia', 'Times New Roman', serif",
            color: '#e8e0d0',
            overflowX: 'hidden',
            position: 'relative',
        },
        particleContainer: {
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 0,
        },
        nav: {
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1.5rem 4rem',
            background: 'rgba(10,10,26,0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(100,180,255,0.1)',
        },
        logo: {
            fontSize: '1.6rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: '#64b4ff',
            fontFamily: "'Georgia', serif",
        },
        logoSpan: { color: '#e8e0d0' },
        navBtns: { display: 'flex', gap: '1rem' },
        btnOutline: {
            padding: '0.55rem 1.6rem',
            border: '1px solid rgba(100,180,255,0.5)',
            borderRadius: '4px',
            background: 'transparent',
            color: '#64b4ff',
            fontFamily: "'Georgia', serif",
            fontSize: '0.9rem',
            cursor: 'pointer',
            letterSpacing: '0.05em',
            transition: 'all 0.3s ease',
        },
        btnPrimary: {
            padding: '0.55rem 1.6rem',
            border: 'none',
            borderRadius: '4px',
            background: 'linear-gradient(135deg, #1a6fc4, #0d4a8a)',
            color: '#fff',
            fontFamily: "'Georgia', serif",
            fontSize: '0.9rem',
            cursor: 'pointer',
            letterSpacing: '0.05em',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 20px rgba(26,111,196,0.4)',
        },
        hero: {
            position: 'relative',
            zIndex: 10,
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '6rem 2rem 4rem',
        },
        badge: {
            display: 'inline-block',
            padding: '0.35rem 1.2rem',
            background: 'rgba(100,180,255,0.1)',
            border: '1px solid rgba(100,180,255,0.3)',
            borderRadius: '20px',
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            color: '#64b4ff',
            marginBottom: '2rem',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease',
        },
        h1: {
            fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
            fontWeight: 400,
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.9s ease 0.2s',
            letterSpacing: '-0.02em',
        },
        h1accent: {
            display: 'block',
            background: 'linear-gradient(135deg, #64b4ff, #4a9eff, #7dd3fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
        },
        subtitle: {
            fontSize: '1.2rem',
            color: 'rgba(232,224,208,0.65)',
            maxWidth: '640px',
            lineHeight: 1.7,
            marginBottom: '3rem',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.9s ease 0.4s',
            fontFamily: "'Georgia', serif",
            fontStyle: 'italic',
        },
        ctaGroup: {
            display: 'flex',
            gap: '1.2rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.9s ease 0.6s',
        },
        ctaPrimary: {
            padding: '1rem 2.5rem',
            background: 'linear-gradient(135deg, #1a6fc4, #0d4a8a)',
            border: 'none',
            borderRadius: '6px',
            color: '#fff',
            fontSize: '1rem',
            fontFamily: "'Georgia', serif",
            cursor: 'pointer',
            letterSpacing: '0.05em',
            boxShadow: '0 8px 30px rgba(26,111,196,0.5)',
            transition: 'all 0.3s ease',
        },
        ctaSecondary: {
            padding: '1rem 2.5rem',
            background: 'transparent',
            border: '1px solid rgba(232,224,208,0.3)',
            borderRadius: '6px',
            color: '#e8e0d0',
            fontSize: '1rem',
            fontFamily: "'Georgia', serif",
            cursor: 'pointer',
            letterSpacing: '0.05em',
            transition: 'all 0.3s ease',
        },
        statsRow: {
            display: 'flex',
            gap: '3rem',
            justifyContent: 'center',
            marginTop: '5rem',
            flexWrap: 'wrap',
            opacity: visible ? 1 : 0,
            transition: 'all 1s ease 0.8s',
        },
        stat: {
            textAlign: 'center',
        },
        statNum: {
            display: 'block',
            fontSize: '2.5rem',
            fontWeight: 300,
            color: '#64b4ff',
            letterSpacing: '-0.02em',
        },
        statLabel: {
            fontSize: '0.75rem',
            letterSpacing: '0.12em',
            color: 'rgba(232,224,208,0.5)',
            textTransform: 'uppercase',
        },
        section: {
            position: 'relative',
            zIndex: 10,
            padding: '6rem 4rem',
            maxWidth: '1200px',
            margin: '0 auto',
        },
        sectionTitle: {
            fontSize: '2rem',
            fontWeight: 400,
            letterSpacing: '-0.01em',
            marginBottom: '0.5rem',
            color: '#e8e0d0',
        },
        sectionSub: {
            fontSize: '1rem',
            color: 'rgba(232,224,208,0.5)',
            fontStyle: 'italic',
            marginBottom: '3rem',
        },
        agentGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
        },
        agentCard: {
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(100,180,255,0.12)',
            borderRadius: '12px',
            padding: '2rem',
            transition: 'all 0.3s ease',
            cursor: 'default',
        },
        agentIcon: {
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, rgba(100,180,255,0.2), rgba(26,111,196,0.2))',
            border: '1px solid rgba(100,180,255,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            marginBottom: '1rem',
        },
        agentName: {
            fontSize: '1rem',
            fontWeight: 600,
            color: '#64b4ff',
            marginBottom: '0.5rem',
            letterSpacing: '0.03em',
        },
        agentDesc: {
            fontSize: '0.88rem',
            color: 'rgba(232,224,208,0.6)',
            lineHeight: 1.6,
        },
        divider: {
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(100,180,255,0.2), transparent)',
            margin: '2rem 0',
        },
        footer: {
            position: 'relative',
            zIndex: 10,
            textAlign: 'center',
            padding: '3rem',
            borderTop: '1px solid rgba(100,180,255,0.08)',
            color: 'rgba(232,224,208,0.35)',
            fontSize: '0.8rem',
            letterSpacing: '0.05em',
        },
    };

    const agents = [
        { icon: '🧠', name: 'Query Understanding', desc: 'Interprets your natural language question and extracts intent, entities, and complexity level.' },
        { icon: '🔍', name: 'Schema Inspector', desc: 'Scans your database structure and identifies only the relevant tables and columns needed.' },
        { icon: '📐', name: 'Query Planner', desc: 'Designs the relational logic — joins, filters, aggregations — before any SQL is written.' },
        { icon: '⚙️', name: 'SQL Generator', desc: 'Translates the execution plan into syntactically precise SQL for your database dialect.' },
        { icon: '✅', name: 'SQL Validator', desc: 'Runs the query against your live database and verifies the result set is correct.' },
        { icon: '🔧', name: 'Corrector', desc: 'If the query fails, it analyzes the error and self-corrects — up to 5 attempts automatically.' },
    ];

    return (
        <div style={styles.page}>
            {/* Particle bg */}
            <div style={styles.particleContainer}>
                {particles.map(p => (
                    <div key={p.id} style={{
                        position: 'absolute',
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        borderRadius: '50%',
                        background: 'rgba(100,180,255,0.4)',
                        animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
                    }} />
                ))}
            </div>

            <style>{`
        @keyframes float { 0%{transform:translateY(0) scale(1);opacity:0.3} 100%{transform:translateY(-40px) scale(1.5);opacity:0.8} }
        button:hover { opacity: 0.85; transform: translateY(-1px); }
      `}</style>

            {/* Nav */}
            <nav style={styles.nav}>
                <div style={styles.logo}>TALK<span style={styles.logoSpan}>2SQL</span></div>
                <div style={styles.navBtns}>
                    <button style={styles.btnOutline} onClick={() => navigate('/login')}>Sign In</button>
                    <button style={styles.btnPrimary} onClick={() => navigate('/signup')}>Get Started</button>
                </div>
            </nav>

            {/* Hero */}
            <section style={styles.hero}>
                <div style={styles.badge}>⚡ POWERED BY 6-AGENT AI ARCHITECTURE</div>
                <h1 style={styles.h1}>
                    Ask your database<br />
                    <span style={styles.h1accent}>anything.</span>
                </h1>
                <p style={styles.subtitle}>
                    Talk2SQL translates plain English into precise SQL queries using a coordinated team of AI agents — no SQL knowledge required.
                </p>
                <div style={styles.ctaGroup}>
                    <button style={styles.ctaPrimary} onClick={() => navigate('/signup')}>Start for Free →</button>
                    <button style={styles.ctaSecondary} onClick={() => navigate('/login')}>Sign In</button>
                </div>
                <div style={styles.statsRow}>
                    {[['83.3%', 'Execution Accuracy'], ['~95%', 'Semantic Correctness'], ['< 6s', 'Response Time'], ['$0.08', 'Per Query']].map(([n, l]) => (
                        <div key={l} style={styles.stat}>
                            <span style={styles.statNum}>{n}</span>
                            <span style={styles.statLabel}>{l}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <div style={styles.divider} />
            <section style={styles.section}>
                <div style={styles.sectionTitle}>How the 6-Agent Pipeline Works</div>
                <div style={styles.sectionSub}>Each agent is a specialist. Together they reason, validate, and self-correct.</div>
                <div style={styles.agentGrid}>
                    {agents.map(a => (
                        <div key={a.name} style={styles.agentCard}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(100,180,255,0.4)'; e.currentTarget.style.background = 'rgba(100,180,255,0.05)'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(100,180,255,0.12)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}>
                            <div style={styles.agentIcon}>{a.icon}</div>
                            <div style={styles.agentName}>{a.name}</div>
                            <div style={styles.agentDesc}>{a.desc}</div>
                        </div>
                    ))}
                </div>
            </section>

            <footer style={styles.footer}>
                © 2025 Talk2SQL · VESIT Mumbai · Built for non-technical users and business decision-makers
            </footer>
        </div>
    );
}