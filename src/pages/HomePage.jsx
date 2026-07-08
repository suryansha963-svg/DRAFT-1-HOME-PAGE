import { useState, useEffect } from 'react';
import SpaceBg from '../components/SpaceBg';
import Footer from '../components/Footer';

// Core team members
const CORE_TEAM = [
  { name: 'Zara Nova', role: 'President', dept: 'CORE LEADERSHIP' },
  { name: 'Eli Vortex', role: 'VP Operations', dept: 'OPERATIONS' },
  { name: 'Mia Solaris', role: 'VP Creative', dept: 'CREATIVE DIRECTION' },
  { name: 'Kai Nebula', role: 'VP Logistics', dept: 'LOGISTICS' },
  { name: 'Aria Flux', role: 'VP Finance', dept: 'FINANCE' },
  { name: 'Orion Blake', role: 'Lead Architect', dept: 'ENGINEERING' },
  { name: 'Luna Crest', role: 'Design Lead', dept: 'DESIGN' },
  { name: 'Rex Photon', role: 'Tech Lead', dept: 'TECHNOLOGY' },
  { name: 'Vega Quinn', role: 'Motion Creator', dept: 'MEDIA' },
  { name: 'Sable Drift', role: 'Project Lead', dept: 'PROJECT MGMT' },
  { name: 'Tara Comet', role: 'Community Lead', dept: 'COMMUNITY' },
  { name: 'Jace Pulsar', role: 'Backend Eng', dept: 'ENGINEERING' },
  { name: 'Nova Chen', role: 'AI Researcher', dept: 'RESEARCH' },
  { name: 'Lyra Storm', role: 'Content Lead', dept: 'CONTENT' },
  { name: 'Zeph Aqua', role: 'Team Lead', dept: 'COORDINATION' },
];

const MENTORS = [
  { name: 'Kira Diamos', role: 'Engineer' },
  { name: 'Leo Iari', role: 'Strategist' },
  { name: 'Milla Hack', role: 'Designer' },
  { name: 'Nissa Ulibri', role: 'Analyst' },
  { name: 'Ora Hale', role: 'Creator' },
  { name: 'Pia Iari', role: 'Researcher' },
  { name: 'Kyn Jalili', role: 'Navigator' },
  { name: 'Sia Kopyt', role: 'Pioneer' },
  { name: 'Teo Lama', role: 'Engineer' },
  { name: 'Uri Molt', role: 'Designer' },
  { name: 'Veda Neon', role: 'Strategist' },
  { name: 'Zac Cashew', role: 'Analyst' },
  { name: 'Kara Dralco', role: 'Creator' },
  { name: 'Leo Dan', role: 'Researcher' },
  { name: 'Milla Fox', role: 'Engineer' },
  { name: 'Mico Oli', role: 'Designer' },
  { name: 'Ora Haze', role: 'Strategist' },
  { name: 'Pan Iza', role: 'Navigator' },
  { name: 'Ryn Zi\'i', role: 'Pioneer' },
  { name: 'Ela Krypt', role: 'Engineer' },
  { name: 'Tea Lama', role: 'Analyst' },
  { name: 'Uri Molt', role: 'Creator' },
  { name: 'Voda Neon', role: 'Researcher' },
  { name: 'Zac Cove', role: 'Designer' },
  { name: 'Kira Den', role: 'Strategist' },
  { name: 'Leo Bon', role: 'Engineer' },
  { name: 'Milla Plus', role: 'Analyst' },
  { name: 'Mi Olleri', role: 'Navigator' },
  { name: 'Ora Hawe', role: 'Pioneer' },
  { name: 'Pan Ion', role: 'Creator' },
  { name: 'Ryn Zelli', role: 'Designer' },
  { name: 'Sia Kopyt', role: 'Researcher' },
  { name: 'Teo Lamar', role: 'Engineer' },
  { name: 'Uri Molten', role: 'Strategist' },
  { name: 'Veda Neen', role: 'Analyst' },
  { name: 'Zac Cash', role: 'Creator' },
  { name: 'Kara Drl', role: 'Designer' },
  { name: 'Leo Deni', role: 'Navigator' },
  { name: 'Milla Foxx', role: 'Engineer' },
  { name: 'Mico Olio', role: 'Pioneer' },
  { name: 'Ora Hazer', role: 'Researcher' },
  { name: 'Pan Isaac', role: 'Analyst' },
  { name: 'Ryn Zion', role: 'Creator' },
  { name: 'Ela Kryptic', role: 'Designer' },
  { name: 'Tea Lamar', role: 'Strategist' },
  { name: 'Uri Moltex', role: 'Engineer' },
  { name: 'Voda Nea', role: 'Navigator' },
  { name: 'Zac Covert', role: 'Pioneer' },
  { name: 'Kira Denico', role: 'Researcher' },
];

const OCS_TEAM = [
  { name: 'Axel Prime', role: 'Operations Brief', dept: 'OCS OPERATIONS' },
  { name: 'Remy Cipher', role: 'Security Strategist', dept: 'OCS SECURITY' },
  { name: 'Sol Nexus', role: 'Protocol Officer', dept: 'OCS PROTOCOL' },
  { name: 'Nova Hawk', role: 'Intel Analyst', dept: 'OCS INTELLIGENCE' },
  { name: 'Zara Shield', role: 'Field Commander', dept: 'OCS COMMAND' },
];

const EVENTS = [
  {
    id: 1, emoji: '🌌', title: 'THE NEBULA GALA', date: 'OCT 13, 2025', time: '8:00 PM',
    location: 'FROSH.HUB Main Hall', category: 'FLAGSHIP', color: '#8b5cf6',
    desc: 'The flagship event of FROSH 2025. A cosmic extravaganza uniting light years of talent, creativity, and pure interstellar energy. Black tie optional — nebula attire required.',
    spots: 500, filled: 342,
  },
  {
    id: 2, emoji: '🎤', title: 'COACH NIGHT', date: 'OCT 13, 2025', time: '10:00 PM',
    location: 'Stellar Amphitheatre', category: 'SOCIAL', color: '#ec4899',
    desc: 'An electrifying night of live performances and community bonding under the stars.',
    spots: 300, filled: 189,
  },
  {
    id: 3, emoji: '💻', title: 'NOVA HACKATHON', date: 'OCT 14, 2025', time: '10:00 AM',
    location: 'Engineering Hub, Lab A', category: 'TECH', color: '#22d3ee',
    desc: 'A 24-hour coding marathon where teams build the future. $5,000 in prizes.',
    spots: 150, filled: 148,
  },
  {
    id: 4, emoji: '🎨', title: 'NEBULA ART SHOW', date: 'OCT 14, 2025', time: '3:00 PM',
    location: 'Creative Arts Centre', category: 'CREATIVE', color: '#f59e0b',
    desc: 'Showcase your cosmic creativity. Open submissions until Oct 10.',
    spots: 200, filled: 87,
  },
  {
    id: 5, emoji: '🌠', title: 'STARGAZING NIGHT', date: 'OCT 15, 2025', time: '9:00 PM',
    location: 'Observatory Rooftop', category: 'EXPERIENCE', color: '#10b981',
    desc: 'Professional telescopes, astrophysicists, and cosmic cocktails for the ultimate celestial evening.',
    spots: 80, filled: 72,
  },
  {
    id: 6, emoji: '🚀', title: 'LAUNCH CEREMONY', date: 'OCT 16, 2025', time: '12:00 PM',
    location: 'Main Quad', category: 'FLAGSHIP', color: '#8b5cf6',
    desc: 'The official send-off ceremony marking the end of FROSH Week 2025. Unmissable.',
    spots: 1000, filled: 634,
  },
];

const ACCENT_COLORS = ['#8b5cf6', '#ec4899', '#22d3ee', '#d946ef', '#f59e0b', '#10b981', '#6366f1', '#f43f5e'];
const GRADIENTS = [
  'linear-gradient(135deg,#4c1d95,#7c3aed)',
  'linear-gradient(135deg,#831843,#db2777)',
  'linear-gradient(135deg,#0e7490,#06b6d4)',
  'linear-gradient(135deg,#6d28d9,#a855f7)',
  'linear-gradient(135deg,#92400e,#f59e0b)',
  'linear-gradient(135deg,#065f46,#10b981)',
  'linear-gradient(135deg,#1e1b4b,#4f46e5)',
  'linear-gradient(135deg,#881337,#f43f5e)',
];

function PhotoCard({ name, role, dept, index, size = 'md', ocs = false }) {
  const [hovered, setHovered] = useState(false);
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const grad = GRADIENTS[index % GRADIENTS.length];
  const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];

  const dims = {
    sm: { avatar: 55, nameSize: '0.68rem', roleSize: '0.55rem' },
    md: { avatar: 75, nameSize: '0.78rem', roleSize: '0.62rem' },
  }[size];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '1.25rem 0.75rem 1rem',
        background: hovered ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)',
        border: `1px solid ${hovered ? accent + '66' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 18,
        transition: 'all 0.3s',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? `0 12px 40px ${accent}22` : 'none',
        cursor: 'pointer',
        textAlign: 'center',
      }}
    >
      <div style={{
        width: dims.avatar, height: dims.avatar,
        borderRadius: '50%',
        background: grad,
        border: `2.5px solid ${accent}55`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: dims.avatar * 0.28,
        fontWeight: 800,
        color: '#fff',
        fontFamily: "'Space Mono', monospace",
        marginBottom: '0.75rem',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: hovered ? `0 0 20px ${accent}44, inset 0 0 20px rgba(0,0,0,0.3)` : `inset 0 0 20px rgba(0,0,0,0.3)`,
        transition: 'box-shadow 0.3s',
      }}>
        <div style={{ position: 'absolute', top: '15%', left: '20%', width: '30%', height: '30%', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', filter: 'blur(4px)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '60%', height: '55%', borderRadius: '50% 50% 0 0', background: 'rgba(0,0,0,0.25)' }} />
        <span style={{ position: 'relative', zIndex: 1, letterSpacing: '0.05em' }}>{initials}</span>
      </div>

      <div style={{ fontSize: dims.nameSize, fontWeight: 700, color: '#f1f5f9', marginBottom: '0.2rem', letterSpacing: '0.04em' }}>
        {name}
      </div>
      <div style={{ fontSize: dims.roleSize, color: accent, fontFamily: "'Space Mono', monospace", letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: dept ? '0.15rem' : 0 }}>
        {role}
      </div>
      {dept && (
        <div style={{ fontSize: '0.58rem', color: 'rgba(148,163,184,0.6)', letterSpacing: '0.06em' }}>{dept}</div>
      )}
      {ocs && (
        <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.6rem', justifyContent: 'center' }}>
          {['🔗','📡'].map((ic,i) => (
            <div key={i} style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem' }}>{ic}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function EventCard({ ev, onRegister }) {
  const pct = Math.round((ev.filled / ev.spots) * 100);
  const almostFull = pct >= 90;
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid ${ev.color}33`,
        borderRadius: 20,
        padding: '1.75rem',
        transition: 'all 0.3s',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = ev.color + '66'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 40px ${ev.color}22`; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = ev.color + '33'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ fontSize: '2.5rem' }}>{ev.emoji}</div>
        <span style={{
          padding: '0.3rem 0.75rem',
          borderRadius: 50,
          fontSize: '0.62rem',
          fontWeight: 700,
          letterSpacing: '0.12em',
          background: ev.color + '22',
          color: ev.color,
          border: `1px solid ${ev.color}44`,
          fontFamily: "'Space Mono', monospace",
        }}>{ev.category}</span>
      </div>

      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.4rem', letterSpacing: '-0.01em' }}>{ev.title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.83rem', lineHeight: 1.6 }}>{ev.desc}</p>
      </div>

      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: "'Space Mono', monospace", display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <div>📅 {ev.date} · {ev.time}</div>
        <div>📍 {ev.location}</div>
      </div>

      {/* Capacity bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.68rem', color: almostFull ? '#f59e0b' : 'var(--text-muted)', fontFamily: "'Space Mono', monospace" }}>
          <span>{almostFull ? '⚠ ALMOST FULL' : `${ev.spots - ev.filled} SPOTS LEFT`}</span>
          <span>{ev.filled}/{ev.spots}</span>
        </div>
        <div style={{ height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.08)' }}>
          <div style={{ height: '100%', borderRadius: 4, width: pct + '%', background: almostFull ? 'linear-gradient(90deg, #f59e0b, #ef4444)' : `linear-gradient(90deg, ${ev.color}, ${ev.color}99)` }} />
        </div>
      </div>

      <button
        onClick={() => onRegister(ev)}
        style={{
          padding: '0.8rem',
          background: pct >= 100 ? 'rgba(255,255,255,0.05)' : `linear-gradient(135deg, ${ev.color}, ${ev.color}bb)`,
          border: pct >= 100 ? '1px solid rgba(255,255,255,0.1)' : 'none',
          borderRadius: 12,
          color: pct >= 100 ? 'var(--text-muted)' : '#fff',
          fontWeight: 700,
          fontSize: '0.78rem',
          letterSpacing: '0.1em',
          cursor: pct >= 100 ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s',
        }}
      >
        {pct >= 100 ? 'FULLY BOOKED' : 'REGISTER →'}
      </button>
    </div>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('Core Team');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [regStep, setRegStep] = useState(1);
  const [regForm, setRegForm] = useState({ name: '', email: '', student_id: '' });

  // Smooth scroll handler
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', position: 'relative' }}>
      {/* ── BACKGROUND ── */}
      <SpaceBg />

      {/* ── HEADER ── */}
      <nav className="navbar" style={{ zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img
            src="/frosh-logo-white.png"
            alt="FROSH"
            style={{ height: 35, objectFit: 'contain' }}
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'inline'; }}
          />
          <span style={{ display: 'none', fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '1.2rem', color: '#fff' }}>FROSH 2026</span>
        </div>

        <div className="navbar-links">
          <a href="#events" onClick={(e) => { e.preventDefault(); scrollToSection('events'); }}>Events</a>
          <a href="#team" onClick={(e) => { e.preventDefault(); scrollToSection('team'); }}>Team</a>
          <a href="#schedule" onClick={(e) => { e.preventDefault(); scrollToSection('schedule'); }}>Schedule</a>
          <a href="#map" onClick={(e) => { e.preventDefault(); scrollToSection('map'); }}>Map</a>
        </div>

        <button className="btn-register" onClick={() => setIsLoginOpen(true)}>Register Now</button>
      </nav>

      {/* ── HERO SECTION ── */}
      <section className="hero" style={{ minHeight: '95vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <div style={{ marginBottom: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Animated Large White FROSH Logo */}
          <div style={{
            position: 'relative',
            width: 'clamp(360px, 68vw, 860px)',
            aspectRatio: '1/1',
            maxHeight: '620px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            {/* Glowing aura circles in background of the logo */}
            <div style={{
              position: 'absolute',
              width: '80%', height: '80%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(236,72,153,0.1) 60%, transparent 80%)',
              filter: 'blur(30px)',
              animation: 'auraPulse 6s ease-in-out infinite',
            }} />
            <img
              src="/frosh-logo-white.png"
              alt="FROSH 2026"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                zIndex: 1,
                filter: 'drop-shadow(0 0 35px rgba(255,255,255,0.75)) drop-shadow(0 0 70px rgba(139,92,246,0.4))',
                animation: 'floatLogo 5s ease-in-out infinite',
              }}
              onError={e => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            {/* Text fallback (hidden if logo loads) */}
            <div style={{ display: 'none', fontFamily: "'Space Mono', monospace", fontSize: '4rem', fontWeight: 900, color: '#fff' }}>
              FROSH <span>2026</span>
            </div>
          </div>

          <p style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.8rem',
            letterSpacing: '0.3em',
            color: 'var(--text-secondary)',
            marginTop: '2rem',
            textTransform: 'uppercase',
            textShadow: '0 2px 10px rgba(0,0,0,0.5)'
          }}>
            Manifesting The Stellar Trials
          </p>
        </div>

        <div className="hero-actions" style={{ display: 'flex', gap: '1.25rem', zIndex: 10 }}>
          <button className="btn-primary" onClick={() => setIsLoginOpen(true)}>REGISTER NOW →</button>
          <button className="btn-outline" onClick={() => scrollToSection('events')}>EXPLORE EVENTS</button>
        </div>
      </section>

      {/* Styled Animations for Hero */}
      <style>{`
        @keyframes floatLogo {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(1.5deg); }
        }
        @keyframes auraPulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.15); opacity: 0.95; }
        }
        .section-anchor {
          scroll-margin-top: 70px;
        }
      `}</style>

      {/* ── EVENTS SECTION ── */}
      <section id="events" className="section section-anchor" style={{ position: 'relative', zIndex: 15 }}>
        <div className="text-center mb-4">
          <div className="section-label">STELLAR CALENDAR</div>
          <h2 className="section-title">EVENT REGISTRATION</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Register to claim your spot in individual trial events. Limited availability.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginTop: '2.5rem' }}>
          {EVENTS.map(ev => (
            <EventCard key={ev.id} ev={ev} onRegister={setSelectedEvent} />
          ))}
        </div>
      </section>

      {/* ── TEAM / MEMBERS SECTION ── */}
      <section id="team" className="section section-anchor" style={{ position: 'relative', zIndex: 15 }}>
        <div className="text-center mb-4">
          <div className="section-label">ORGANIZATIONAL MATRIX</div>
          <h2 className="section-title">THE CORE NEBULA</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Meet the system architects and advisors guiding the Stellar Trials.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="pill-group" style={{ justifyContent: 'center', margin: '2rem 0' }}>
          {['Core Team', 'Mentors', 'OCS Team'].map(tab => (
            <button
              key={tab}
              className={`pill ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'Core Team' ? '★ ' : tab === 'Mentors' ? '◈ ' : '🛡 '} {tab}
            </button>
          ))}
        </div>

        {/* Core Team Grid */}
        {activeTab === 'Core Team' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1.25rem' }}>
            {CORE_TEAM.map((m, i) => (
              <PhotoCard key={m.name} {...m} index={i} size="md" />
            ))}
          </div>
        )}

        {/* Mentors Grid */}
        {activeTab === 'Mentors' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '0.85rem' }}>
            {MENTORS.map((m, i) => (
              <PhotoCard key={m.name + i} {...m} index={i + 15} size="sm" />
            ))}
          </div>
        )}

        {/* OCS Team Dossier Cards */}
        {activeTab === 'OCS Team' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {OCS_TEAM.map((m, i) => (
              <div key={m.name} style={{
                background: 'rgba(34,211,238,0.04)',
                border: '1px solid rgba(34,211,238,0.18)',
                borderRadius: 20,
                padding: '1.75rem 1.25rem',
                textAlign: 'center',
                transition: 'all 0.3s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.4)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(34,211,238,0.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.18)'; e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <div style={{
                  width: 90, height: 90,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(34,211,238,0.15), rgba(139,92,246,0.2))',
                  border: '2px solid rgba(34,211,238,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', fontWeight: 800,
                  color: '#22d3ee',
                  fontFamily: "'Space Mono', monospace",
                  margin: '0 auto 1rem',
                  position: 'relative', overflow: 'hidden',
                  boxShadow: '0 0 20px rgba(34,211,238,0.15), inset 0 0 20px rgba(0,0,0,0.3)',
                }}>
                  <div style={{ position: 'absolute', top: '15%', left: '25%', width: '25%', height: '25%', borderRadius: '50%', background: 'rgba(255,255,255,0.15)', filter: 'blur(4px)' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '60%', height: '55%', borderRadius: '50% 50% 0 0', background: 'rgba(0,0,0,0.25)' }} />
                  <span>A{20 + i}</span>
                </div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.25rem 0.7rem',
                  background: 'rgba(34,211,238,0.1)',
                  border: '1px solid rgba(34,211,238,0.25)',
                  borderRadius: 50,
                  fontSize: '0.6rem', color: '#22d3ee',
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: '0.1em',
                  marginBottom: '0.75rem',
                }}>
                  ● AGENT {20 + i}
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '0.3rem' }}>{m.name}</div>
                <div style={{ fontSize: '0.65rem', color: '#22d3ee', fontFamily: "'Space Mono', monospace", fontStyle: 'italic', marginBottom: '0.2rem' }}>{m.role}</div>
                <div style={{ fontSize: '0.6rem', color: 'rgba(148,163,184,0.5)', letterSpacing: '0.08em' }}>{m.dept}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── SCHEDULE SECTION ── */}
      <section id="schedule" className="section section-anchor" style={{ position: 'relative', zIndex: 15 }}>
        <div className="text-center mb-4">
          <div className="section-label">PROTOCOL ROADMAP</div>
          <h2 className="section-title">THE TRIALS SCHEDULE</h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Check the timeline to guide your passage through the Nebula.
          </p>
        </div>

        <div style={{ maxWidth: 800, margin: '3rem auto 0', padding: '0 1.5rem', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 'calc(50% - 1px)', top: 0, bottom: 0, width: 2, background: 'rgba(255,255,255,0.08)' }} />
          {[
            { day: 'DAY 01', title: 'Arrival & Gathering', desc: 'Initialize protocols, check in to accommodations, and join the Welcome Assembly.', color: '#8b5cf6', align: 'left' },
            { day: 'DAY 02', title: 'The Nebula Gala', desc: 'Engage with peers at the flagship social gathering of FROSH 2025.', color: '#ec4899', align: 'right' },
            { day: 'DAY 03', title: 'Nova Hackathon', desc: 'Collaborate to architect systems and solve the trial challenges.', color: '#22d3ee', align: 'left' },
            { day: 'DAY 04', title: 'Launch Ceremony', desc: 'Final address, awards declaration, and passage into standard operations.', color: '#10b981', align: 'right' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: item.align === 'left' ? 'flex-start' : 'flex-end', margin: '2rem 0', width: '100%', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', width: 12, height: 12, borderRadius: '50%', background: item.color, border: '4px solid var(--bg-primary)', zIndex: 2 }} />
              <div style={{
                width: '45%',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '1.25rem',
                borderRadius: 16,
                textAlign: item.align,
              }}>
                <span style={{ fontSize: '0.65rem', fontFamily: "'Space Mono', monospace", color: item.color, fontWeight: 700 }}>{item.day}</span>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, margin: '0.25rem 0' }}>{item.title}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CAMPUS MAP SECTION ── */}
      <section id="map" className="section section-anchor" style={{ position: 'relative', zIndex: 15, paddingBottom: '6rem' }}>
        <div className="section-label">NAVIGATIONAL ASSISTANCE</div>
        <h2 className="section-title">CAMPUS RADAR MAP</h2>
        <p className="section-desc mb-4">Radar coordinates of primary trial centers.</p>
        <div className="map-container">
          <div className="map-placeholder" style={{ height: 350 }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '0.75rem', animation: 'pulseRadar 2s infinite' }}>📡</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.15em', fontFamily: "'Space Mono', monospace" }}>COSMIC RADAR MAP ACTIVE</div>
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                {['MAIN STAGE', 'HACKATHON HALL', 'COSMIC BAR', 'INFO TERMINAL'].map(label => (
                  <div key={label} style={{
                    padding: '0.35rem 0.85rem',
                    background: 'rgba(139,92,246,0.12)',
                    border: '1px solid rgba(139,92,246,0.22)',
                    borderRadius: 50,
                    fontSize: '0.65rem',
                    color: 'var(--accent-purple)',
                    letterSpacing: '0.1em'
                  }}>{label}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes pulseRadar {
          0% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 1; }
          100% { transform: scale(1); opacity: 0.6; }
        }
      `}</style>

      {/* ── REGISTER / LOGIN WINDOW (MODAL) ── */}
      {isLoginOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
        }} onClick={() => setIsLoginOpen(false)}>
          <div className="login-box" style={{
            background: 'rgba(12,11,26,0.92)',
            border: '1px solid var(--border-glow)',
            boxShadow: '0 0 50px rgba(139,92,246,0.2)',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div className="login-eyebrow" style={{ margin: 0 }}>INITIALIZING PROTOCOL</div>
              <button onClick={() => setIsLoginOpen(false)} style={{ background: 'none', color: 'var(--text-muted)', fontSize: '1.2rem' }}>✕</button>
            </div>
            
            <h1 className="login-title" style={{ fontSize: '2rem', marginBottom: '2rem' }}>
              ENTER THE <span className="italic-grad">NEBULA</span>
            </h1>

            <div className="login-field">
              <label>USERNAME</label>
              <div className="input-wrap">
                <span className="input-icon">👤</span>
                <input
                  type="text"
                  placeholder="star.lord.25"
                  className="login-input"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="login-field">
              <div className="field-row">
                <label>PASSWORD</label>
                <a href="#forgot" className="forgot-link">FORGOT?</a>
              </div>
              <div className="input-wrap">
                <span className="input-icon">🔒</span>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="login-input"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button className="btn-auth" onClick={() => { alert('Authentication Success! Protocol Complete.'); setIsLoginOpen(false); }}>
              AUTHENTICATE →
            </button>

            <div className="divider-text">CONNECT WITH IDENTITY</div>

            <div className="social-btns">
              <button className="btn-social" onClick={() => setIsLoginOpen(false)}><span>G</span> GOOGLE</button>
              <button className="btn-social" onClick={() => setIsLoginOpen(false)}><span>🍎</span> APPLE</button>
            </div>
          </div>
        </div>
      )}

      {/* ── EVENT TICKET REGISTRATION MODAL ── */}
      {selectedEvent && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
        }} onClick={() => setSelectedEvent(null)}>
          <div style={{
            background: 'rgba(15,14,30,0.95)',
            border: `1px solid ${selectedEvent.color}44`,
            borderRadius: 24, padding: '2.5rem', maxWidth: 480, width: '100%',
            boxShadow: `0 0 60px ${selectedEvent.color}22`,
          }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 900 }}>{selectedEvent.emoji} {selectedEvent.title}</h2>
              <button onClick={() => { setSelectedEvent(null); setRegStep(1); }} style={{ background: 'none', color: 'var(--text-muted)', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
            </div>

            {regStep === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { key: 'name', label: 'FULL NAME', placeholder: 'Aria Stardust', type: 'text' },
                  { key: 'email', label: 'EMAIL', placeholder: 'aria@university.edu', type: 'email' },
                  { key: 'student_id', label: 'STUDENT ID', placeholder: 'U1234567', type: 'text' },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: 'block', fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--text-muted)', marginBottom: '0.4rem', fontFamily: "'Space Mono', monospace" }}>{f.label}</label>
                    <input
                      type={f.type} placeholder={f.placeholder}
                      value={regForm[f.key]}
                      onChange={e => setRegForm(p => ({ ...p, [f.key]: e.target.value }))}
                      style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, color: '#fff', fontSize: '0.9rem', fontFamily: "'Space Grotesk', sans-serif", outline: 'none' }}
                    />
                  </div>
                ))}
                <button onClick={() => setRegStep(2)} style={{
                  marginTop: '0.5rem', padding: '0.9rem',
                  background: `linear-gradient(135deg, ${selectedEvent.color}, ${selectedEvent.color}bb)`,
                  border: 'none', borderRadius: 12, color: '#fff', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', cursor: 'pointer'
                }}>CONTINUE →</button>
              </div>
            )}

            {regStep === 2 && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎫</div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem', color: selectedEvent.color }}>YOU'RE REGISTERED!</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.87rem' }}>
                  Confirmation sent to <strong style={{ color: '#fff' }}>{regForm.email || 'your email'}</strong>.<br />See you at {selectedEvent.title}!
                </p>
                <div style={{ padding: '1rem', background: selectedEvent.color + '15', border: `1px solid ${selectedEvent.color}33`, borderRadius: 12, fontFamily: "'Space Mono', monospace", fontSize: '0.8rem', color: selectedEvent.color, letterSpacing: '0.1em', marginBottom: '1.5rem' }}>
                  TICKET #{Math.random().toString(36).slice(2, 10).toUpperCase()}
                </div>
                <button onClick={() => { setSelectedEvent(null); setRegStep(1); }} style={{ padding: '0.8rem 2rem', background: 'transparent', border: `1px solid ${selectedEvent.color}`, borderRadius: 50, color: selectedEvent.color, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', letterSpacing: '0.08em' }}>CLOSE</button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
