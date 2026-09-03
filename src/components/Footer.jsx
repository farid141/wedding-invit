import { config } from '../utils/config'
import { Ornament } from './Ornament'

export function Footer() {
  return (
    <footer style={{
      padding: '5rem 2rem',
      background: 'var(--brown)',
      textAlign: 'center',
      color: 'var(--cream)',
    }}>
      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '10px',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'var(--gold-light)',
        marginBottom: '1.5rem',
        opacity: 0.7,
      }}>
        Wassalamu'alaikum Warahmatullahi Wabarakatuh
      </p>

      <h2 style={{
        fontFamily: 'var(--font-primary)',
        fontSize: 'clamp(2rem, 6vw, 3rem)',
        fontWeight: 300,
        color: 'var(--cream)',
        letterSpacing: '-0.01em',
        marginBottom: '0.5rem',
      }}>
        {config.bride.name}
      </h2>
      <p style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '1.2rem',
        fontStyle: 'italic',
        color: 'var(--gold-light)',
        marginBottom: '0.5rem',
      }}>
        &amp;
      </p>
      <h2 style={{
        fontFamily: 'var(--font-primary)',
        fontSize: 'clamp(2rem, 6vw, 3rem)',
        fontWeight: 300,
        color: 'var(--cream)',
        marginBottom: '2rem',
      }}>
        {config.groom.name}
      </h2>

      <Ornament style={{ margin: '0 auto 2rem', opacity: 0.5 }} />

      <p style={{
        fontFamily: 'var(--font-primary)',
        fontStyle: 'italic',
        fontSize: '0.9rem',
        color: 'var(--gold-light)',
        opacity: 0.6,
        lineHeight: 1.8,
        maxWidth: 340,
        margin: '0 auto',
      }}>
        {config.akad.dateDisplay}
      </p>
    </footer>
  )
}
