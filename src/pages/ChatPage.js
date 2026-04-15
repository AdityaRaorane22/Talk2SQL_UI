import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AGENTS = [
    { id: 'query_understanding', name: 'Query Understanding', icon: '🧠', color: '#a78bfa' },
    { id: 'schema_inspector', name: 'Schema Inspector', icon: '🔍', color: '#60a5fa' },
    { id: 'query_planner', name: 'Query Planner', icon: '📐', color: '#34d399' },
    { id: 'sql_generator', name: 'SQL Generator', icon: '⚙️', color: '#fbbf24' },
    { id: 'validator', name: 'SQL Validator', icon: '✅', color: '#4ade80' },
];

const DUMMY_RESPONSES = {
    default: {
        steps: [
            { agent: 'query_understanding', msg: 'Parsed intent: SELECT query · Entities detected · Complexity: Medium', delay: 500 },
            { agent: 'schema_inspector', msg: 'Identified 3 relevant tables · 12 columns selected · 2 foreign key paths mapped', delay: 1200 },
            { agent: 'query_planner', msg: 'Join path: orders → customers → products · Aggregation: GROUP BY month · Filter: date range applied', delay: 2200 },
            { agent: 'sql_generator', msg: 'SELECT c.name, SUM(o.amount) FROM orders o JOIN customers c ON o.customer_id = c.id WHERE o.date >= \'2024-01-01\' GROUP BY c.name ORDER BY 2 DESC LIMIT 10', delay: 3200, isSQL: true },
            { agent: 'validator', msg: 'Execution successful · 10 rows returned · No errors detected · Semantic correctness: ✓', delay: 4200 },
        ],
        result: [
            { Customer: 'Reliance Industries', Revenue: '₹4,82,000' },
            { Customer: 'Tata Consultancy', Revenue: '₹3,91,500' },
            { Customer: 'Infosys Ltd', Revenue: '₹3,24,000' },
            { Customer: 'HDFC Bank', Revenue: '₹2,88,200' },
            { Customer: 'Wipro Limited', Revenue: '₹2,41,700' },
        ],
    },
};

const LOADING_MSGS = [
    'Agents are thinking...', 'Inspecting your schema...', 'Planning query logic...',
    'Generating SQL...', 'Running validation...', 'Almost there...',
    'Cross-checking results...', 'Verifying semantic correctness...',
];

const SYSTEM_INIT = [
    { type: 'system', text: '🔌 Database connected successfully' },
    { type: 'system', text: '🗂️ Schema configured · 8 tables detected · 34 columns indexed' },
    { type: 'system', text: '🔗 Foreign key relationships mapped · Ready to accept queries' },
    { type: 'system', text: '✨ All 6 agents initialized and standing by' },
];

export default function ChatPage() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [loadingMsg, setLoadingMsg] = useState('');
    const [loadingIdx, setLoadingIdx] = useState(0);
    const bottomRef = useRef();
    const loadingRef = useRef(null);

    useEffect(() => {
        let i = 0;
        const addMsg = () => {
            if (i < SYSTEM_INIT.length) {
                setMessages(m => [...m, SYSTEM_INIT[i]]);
                i++;
                setTimeout(addMsg, 600);
            }
        };
        setTimeout(addMsg, 400);
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, loadingMsg]);

    useEffect(() => {
        if (isProcessing) {
            loadingRef.current = setInterval(() => {
                setLoadingIdx(i => (i + 1) % LOADING_MSGS.length);
            }, 700);
        } else {
            clearInterval(loadingRef.current);
            setLoadingMsg('');
        }
        return () => clearInterval(loadingRef.current);
    }, [isProcessing]);

    useEffect(() => {
        if (isProcessing) setLoadingMsg(LOADING_MSGS[loadingIdx]);
    }, [loadingIdx, isProcessing]);

    const sendQuery = async () => {
        if (!input.trim() || isProcessing) return;
        const query = input.trim();
        setInput('');
        setMessages(m => [...m, { type: 'user', text: query }]);
        setIsProcessing(true);

        const steps = DUMMY_RESPONSES.default.steps;
        for (const step of steps) {
            await new Promise(r => setTimeout(r, step.delay - (steps.indexOf(step) > 0 ? steps[steps.indexOf(step) - 1].delay : 0)));
            setMessages(m => [...m, { type: 'agent', agent: step.agent, text: step.msg, isSQL: step.isSQL }]);
        }

        await new Promise(r => setTimeout(r, 500));
        setMessages(m => [...m, { type: 'result', data: DUMMY_RESPONSES.default.result }]);
        setIsProcessing(false);
    };

    const s = {
        page: {
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            background: 'linear-gradient(135deg, #0a0a1a 0%, #0d1b2a 100%)',
            fontFamily: "'Georgia', serif",
            color: '#e8e0d0',
        },
        header: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            background: 'rgba(10,10,26,0.95)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(100,180,255,0.1)',
        },
        logo: { fontSize: '1.2rem', color: '#64b4ff', fontWeight: 700, letterSpacing: '0.08em' },
        statusDot: { display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e', marginRight: '0.5rem', boxShadow: '0 0 8px #22c55e', animation: 'blink 2s ease-in-out infinite' },
        status: { fontSize: '0.8rem', color: 'rgba(232,224,208,0.5)' },
        endBtn: {
            padding: '0.45rem 1.2rem',
            background: 'transparent',
            border: '1px solid rgba(255,100,100,0.4)',
            borderRadius: '6px',
            color: 'rgba(255,150,150,0.8)',
            fontFamily: "'Georgia', serif",
            fontSize: '0.82rem',
            cursor: 'pointer',
        },
        chatArea: {
            flex: 1,
            overflowY: 'auto',
            padding: '1.5rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.8rem',
        },
        inputRow: {
            display: 'flex',
            gap: '0.8rem',
            padding: '1rem 2rem',
            background: 'rgba(10,10,26,0.9)',
            borderTop: '1px solid rgba(100,180,255,0.1)',
        },
        input: {
            flex: 1,
            padding: '0.85rem 1.2rem',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(100,180,255,0.2)',
            borderRadius: '10px',
            color: '#e8e0d0',
            fontFamily: "'Georgia', serif",
            fontSize: '0.95rem',
            outline: 'none',
        },
        sendBtn: {
            padding: '0.85rem 1.8rem',
            background: isProcessing ? 'rgba(26,111,196,0.3)' : 'linear-gradient(135deg,#1a6fc4,#0d4a8a)',
            border: 'none',
            borderRadius: '10px',
            color: '#fff',
            fontFamily: "'Georgia', serif",
            cursor: isProcessing ? 'not-allowed' : 'pointer',
            fontSize: '0.95rem',
            transition: 'all 0.3s',
        },
    };

    const renderMessage = (msg, i) => {
        if (msg.type === 'system') return (
            <div key={i} style={{ textAlign: 'center', fontSize: '0.8rem', color: 'rgba(100,180,255,0.6)', padding: '0.3rem 0', fontStyle: 'italic' }}>
                {msg.text}
            </div>
        );

        if (msg.type === 'user') return (
            <div key={i} style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ maxWidth: '65%', background: 'linear-gradient(135deg,#1a6fc4,#0d4a8a)', borderRadius: '12px 12px 2px 12px', padding: '0.85rem 1.2rem', fontSize: '0.95rem', lineHeight: 1.5 }}>
                    {msg.text}
                </div>
            </div>
        );

        if (msg.type === 'agent') {
            const agent = AGENTS.find(a => a.id === msg.agent);
            return (
                <div key={i} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start', animation: 'fadeIn 0.4s ease' }}>
                    <div style={{ minWidth: '36px', height: '36px', borderRadius: '8px', background: `${agent?.color}22`, border: `1px solid ${agent?.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
                        {agent?.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.7rem', color: agent?.color, letterSpacing: '0.1em', marginBottom: '0.3rem', textTransform: 'uppercase' }}>{agent?.name}</div>
                        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '0 10px 10px 10px', padding: '0.75rem 1rem', fontSize: msg.isSQL ? '0.82rem' : '0.88rem', fontFamily: msg.isSQL ? "'Courier New', monospace" : "'Georgia', serif", color: msg.isSQL ? '#86efac' : 'rgba(232,224,208,0.85)', lineHeight: 1.5, wordBreak: 'break-all' }}>
                            {msg.text}
                        </div>
                    </div>
                </div>
            );
        }

        if (msg.type === 'result') {
            const cols = Object.keys(msg.data[0] || {});
            return (
                <div key={i} style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '10px', padding: '1.2rem', animation: 'fadeIn 0.5s ease' }}>
                    <div style={{ fontSize: '0.75rem', color: '#22c55e', letterSpacing: '0.1em', marginBottom: '1rem', textTransform: 'uppercase' }}>📊 Query Result · {msg.data.length} rows</div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                            <thead>
                                <tr>{cols.map(c => <th key={c} style={{ textAlign: 'left', padding: '0.5rem 1rem', borderBottom: '1px solid rgba(34,197,94,0.2)', color: '#22c55e', fontWeight: 600, letterSpacing: '0.05em' }}>{c}</th>)}</tr>
                            </thead>
                            <tbody>
                                {msg.data.map((row, ri) => (
                                    <tr key={ri} style={{ background: ri % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                                        {cols.map(c => <td key={c} style={{ padding: '0.5rem 1rem', color: 'rgba(232,224,208,0.8)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{row[c]}</td>)}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        }
    };

    return (
        <div style={s.page}>
            <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:rgba(100,180,255,0.2);border-radius:2px}
      `}</style>

            <div style={s.header}>
                <div>
                    <div style={s.logo}>TALK2SQL <span style={{ fontSize: '0.7rem', color: 'rgba(232,224,208,0.4)', letterSpacing: '0.08em' }}>SESSION ACTIVE</span></div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <span style={s.statusDot} />
                    <span style={s.status}>{isProcessing ? loadingMsg : 'Ready for queries'}</span>
                </div>
                <button style={s.endBtn} onClick={() => { logout(); navigate('/'); }}>End Session ✕</button>
            </div>

            <div style={s.chatArea}>
                {messages.map(renderMessage)}
                {isProcessing && (
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', padding: '0.5rem 0', animation: 'fadeIn 0.3s ease' }}>
                        <div style={{ display: 'flex', gap: '4px' }}>
                            {[0, 1, 2].map(d => <div key={d} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#64b4ff', animation: `blink 1.2s ease-in-out ${d * 0.2}s infinite` }} />)}
                        </div>
                        <span style={{ fontSize: '0.82rem', color: 'rgba(100,180,255,0.6)', fontStyle: 'italic' }}>{loadingMsg}</span>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            <div style={s.inputRow}>
                <input
                    style={s.input}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendQuery()}
                    placeholder="Ask anything about your database... e.g. 'Show top 10 customers by revenue'"
                    disabled={isProcessing}
                />
                <button style={s.sendBtn} onClick={sendQuery} disabled={isProcessing || !input.trim()}>
                    {isProcessing ? '...' : 'Send →'}
                </button>
            </div>
        </div>
    );
}