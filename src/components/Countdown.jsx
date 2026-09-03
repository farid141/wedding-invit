import { useScrollReveal } from '../hooks/useScrollReveal'
import { useCountdown } from '../hooks/useCountdown'
import { config } from '../utils/config'
import { FloralDivider } from './Ornament'

function TimeUnit({ value, label }) {
  return (
    <div style={{ textAlign: 'center', minWidth: 64 }}>
      <div style={{
        fontFamily: 'var(--font-primary)',
        fontSize: 'clamp(2.5rem, 7vw, 3.5rem)',
        fontWeight: 300,
        color: 'var(--brown)',
        lineHeight: 1,
        marginBottom: '6px',
      }}>
        {String(value).padStart(2, '0')}
      </div>
      <div style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '10px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--gold)',
      }}>
        {label}
      </div>
    </div>
  )
}

export function Countdown() {
  const [ref, visible] = useScrollReveal()
  const t = useCountdown(config.countdownTarget)
  const isPast = Object.values(t).every(v => v === 0)

  return (
    <section ref={ref} style={{
      padding: '5rem 2rem',
      textAlign: 'center',
      background: 'var(--cream)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease',
    }}>
      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '10px',
        letterSpacing: '0.25em',
        color: 'var(--gold)',
        textTransform: 'uppercase',
        marginBottom: '1rem',
      }}>
        Menuju Hari Bahagia
      </p>

      <FloralDivider style={{ marginBottom: '3rem' }} />

      {isPast ? (
        <p style={{ fontFamily: 'var(--font-primary)', fontSize: '1.5rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>
          Alhamdulillah, hari yang dinantikan telah tiba ✨
        </p>
      ) : (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 'clamp(16px, 4vw, 40px)',
          flexWrap: 'wrap',
        }}>
          <TimeUnit value={t.days} label="Hari" />
          <span style={{ color: 'var(--gold)', fontSize: '1.5rem', fontWeight: 300, marginBottom: '24px' }}>:</span>
          <TimeUnit value={t.hours} label="Jam" />
          <span style={{ color: 'var(--gold)', fontSize: '1.5rem', fontWeight: 300, marginBottom: '24px' }}>:</span>
          <TimeUnit value={t.minutes} label="Menit" />
          <span style={{ color: 'var(--gold)', fontSize: '1.5rem', fontWeight: 300, marginBottom: '24px' }}>:</span>
          <TimeUnit value={t.seconds} label="Detik" />
        </div>
      )}
    </section>
  )
}
