import { useScrollReveal } from '../hooks/useScrollReveal'
import { config } from '../utils/config'
import { FloralDivider } from './Ornament'

function EventCard({ title, event, delay }) {
  return (
    <div style={{
      background: 'var(--white)',
      border: '0.5px solid var(--border)',
      padding: '2.5rem',
      flex: 1,
      minWidth: 260,
      maxWidth: 360,
      textAlign: 'center',
      position: 'relative',
      animationDelay: `${delay}ms`,
    }}>
      {/* Corner accents */}
      {[
        { top: 8, left: 8 },
        { top: 8, right: 8, transform: 'rotate(90deg)' },
        { bottom: 8, right: 8, transform: 'rotate(180deg)' },
        { bottom: 8, left: 8, transform: 'rotate(270deg)' },
      ].map((pos, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="none"
          style={{ position: 'absolute', width: 14, height: 14, opacity: 0.5, ...pos }}>
          <path d="M1 1 L1 8" stroke="#B8966A" strokeWidth="0.8" />
          <path d="M1 1 L8 1" stroke="#B8966A" strokeWidth="0.8" />
        </svg>
      ))}

      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '10px',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'var(--gold)',
        marginBottom: '1.25rem',
      }}>
        {title}
      </p>

      <h3 style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '1.6rem',
        fontWeight: 300,
        color: 'var(--brown)',
        marginBottom: '1rem',
        lineHeight: 1.3,
      }}>
        {event.dateDisplay}
      </h3>

      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '11px',
        letterSpacing: '0.1em',
        color: 'var(--gold)',
        marginBottom: '1.25rem',
      }}>
        {event.time}
      </p>

      <div style={{
        width: 30, height: '0.5px',
        background: 'var(--gold-light)',
        margin: '0 auto 1.25rem',
      }} />

      <p style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '1.05rem',
        color: 'var(--brown)',
        marginBottom: '4px',
        fontWeight: 500,
      }}>
        {event.venue}
      </p>
      <p style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '0.875rem',
        color: 'var(--text-muted)',
        fontStyle: 'italic',
        lineHeight: 1.6,
        marginBottom: '1.5rem',
      }}>
        {event.address}
      </p>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <a href={event.mapsUrl} target="_blank" rel="noreferrer" style={btnStyle}>
          Google Maps
        </a>
        <a href={event.wazeUrl} target="_blank" rel="noreferrer" style={btnStyle}>
          Waze
        </a>
      </div>
    </div>
  )
}

const btnStyle = {
  padding: '8px 18px',
  border: '0.5px solid var(--gold)',
  color: 'var(--brown)',
  fontFamily: 'var(--font-sans)',
  fontSize: '10px',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  textDecoration: 'none',
  transition: 'all 0.2s ease',
  background: 'transparent',
}

export function Events() {
  const [ref, visible] = useScrollReveal()

  return (
    <section ref={ref} style={{
      padding: '5rem 2rem',
      background: 'var(--cream)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease',
    }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p style={{
          fontFamily: 'var(--font-primary)',
          fontSize: '10px',
          letterSpacing: '0.25em',
          color: 'var(--brown)',
          textTransform: 'uppercase',
          textAlign: 'center',
          marginBottom: '0.5rem',
        }}>
          Dengan penuh rasa syukur atas rahmat dan ridho Allah SWT, 
          kami mengundang Bapak/Ibu/Saudara/i untuk hadir 
          dan memberikan doa restu pada rangkaian acara pernikahan kami
           yang akan diselenggarakan pada:
        </p>
        <h2 style={{
          fontFamily: 'var(--font-primary)',
          fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
          fontWeight: 300,
          color: 'var(--gold)',
          textAlign: 'center',
          marginBottom: '0.75rem',
        }}>
          {config.dateDisplay}
        </h2>

        <FloralDivider style={{ marginBottom: '3rem' }} />

        <div style={{
          display: 'flex',
          gap: '1.5rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <EventCard title="Akad Nikah" event={config.akad} delay={0} />
          <EventCard title="Resepsi" event={config.resepsi} delay={150} />
        </div>
      </div>
    </section>
  )
}
