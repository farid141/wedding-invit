import { useEffect, useState } from 'react'
import { Ornament } from './Ornament'
import { config } from '../utils/config'

export function Cover({ guestName, onOpen }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: `linear-gradient(160deg, #FAF6F0 0%, #F0E8DC 60%, #E8D8C4 100%)`,
      position: 'relative',
      overflow: 'hidden',
      padding: '2rem',
    }}>
      {/* Background pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 20%, rgba(184,150,106,0.06) 0%, transparent 50%),
                          radial-gradient(circle at 80% 80%, rgba(184,150,106,0.08) 0%, transparent 50%)`,
        pointerEvents: 'none',
      }} />

      {/* Corner ornaments */}
      {[
        { top: 16, left: 16, transform: 'none' },
        { top: 16, right: 16, transform: 'rotate(90deg)' },
        { bottom: 16, right: 16, transform: 'rotate(180deg)' },
        { bottom: 16, left: 16, transform: 'rotate(270deg)' },
      ].map((pos, i) => (
        <svg key={i} viewBox="0 0 60 60" fill="none"
          style={{ position: 'absolute', width: 48, height: 48, opacity: 0.5, ...pos }}>
          <path d="M2 2 L2 22" stroke="#B8966A" strokeWidth="0.8" />
          <path d="M2 2 L22 2" stroke="#B8966A" strokeWidth="0.8" />
          <circle cx="2" cy="2" r="2" fill="#B8966A" />
        </svg>
      ))}

      <div style={{
        textAlign: 'center', maxWidth: 400,
        opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(20px)',
        transition: 'opacity 1s ease, transform 1s ease',
      }}>
        {/* Bismillah */}
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '11px',
          letterSpacing: '0.2em',
          color: 'var(--gold)',
          textTransform: 'uppercase',
          marginBottom: '2rem',
          opacity: 0.8,
        }}>
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
        </p>

        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '11px',
          letterSpacing: '0.25em',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          Undangan Pernikahan
        </p>

        <Ornament style={{ margin: '0 auto 1.5rem' }} />

        <h1 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(2.8rem, 8vw, 4.5rem)',
          fontWeight: 300,
          lineHeight: 1.1,
          color: 'var(--brown)',
          letterSpacing: '-0.01em',
          marginBottom: '0.5rem',
        }}>
          {config.bride.name}
        </h1>

        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.3rem',
          color: 'var(--gold)',
          fontStyle: 'italic',
          marginBottom: '0.5rem',
        }}>
          &amp;
        </p>

        <h1 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(2.8rem, 8vw, 4.5rem)',
          fontWeight: 300,
          lineHeight: 1.1,
          color: 'var(--brown)',
          letterSpacing: '-0.01em',
          marginBottom: '2rem',
        }}>
          {config.groom.name}
        </h1>

        <Ornament style={{ margin: '0 auto 2rem' }} />

        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1rem',
          color: 'var(--text-muted)',
          marginBottom: '0.5rem',
          fontStyle: 'italic',
        }}>
          {config.akad.dateDisplay}
        </p>

        {guestName && (
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '11px',
            letterSpacing: '0.15em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            marginBottom: '2rem',
            marginTop: '1.5rem',
          }}>
            Kepada Yth. <span style={{ color: 'var(--gold)' }}>{guestName}</span>
          </p>
        )}

        <button onClick={onOpen} style={{
          marginTop: '2rem',
          padding: '14px 40px',
          background: 'transparent',
          border: '0.5px solid var(--gold)',
          color: 'var(--brown)',
          fontFamily: 'var(--font-sans)',
          fontSize: '11px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          position: 'relative',
          overflow: 'hidden',
        }}
          onMouseEnter={e => {
            e.target.style.background = 'var(--gold)'
            e.target.style.color = 'var(--white)'
          }}
          onMouseLeave={e => {
            e.target.style.background = 'transparent'
            e.target.style.color = 'var(--brown)'
          }}
        >
          Buka Undangan
        </button>
      </div>
    </div>
  )
}
