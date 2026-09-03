import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { config } from '../utils/config'
import { FloralDivider } from './Ornament'

function RekeningCard({ rek }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(rek.number)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{
      background: 'var(--white)',
      border: '0.5px solid var(--border)',
      padding: '1.75rem',
      flex: 1,
      minWidth: 220,
      maxWidth: 300,
      textAlign: 'center',
    }}>
      <p style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '10px',
        letterSpacing: '0.2em',
        color: 'var(--gold)',
        textTransform: 'uppercase',
        marginBottom: '0.75rem',
      }}>
        {rek.bank}
      </p>
      <p style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '1.5rem',
        fontWeight: 300,
        color: 'var(--brown)',
        letterSpacing: '0.1em',
        marginBottom: '6px',
      }}>
        {rek.number}
      </p>
      <p style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '0.875rem',
        fontStyle: 'italic',
        color: 'var(--text-muted)',
        marginBottom: '1.25rem',
      }}>
        a.n. {rek.name}
      </p>
      <button onClick={copy} style={{
        padding: '8px 24px',
        background: 'transparent',
        border: `0.5px solid ${copied ? 'var(--gold)' : 'var(--border)'}`,
        color: copied ? 'var(--gold)' : 'var(--text-muted)',
        fontFamily: 'var(--font-sans)',
        fontSize: '10px',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        width: '100%',
      }}>
        {copied ? '✓ Tersalin' : 'Salin Nomor'}
      </button>
    </div>
  )
}

export function Amplop() {
  const [ref, visible] = useScrollReveal()

  return (
    <section ref={ref} style={{
      padding: '5rem 2rem',
      background: `linear-gradient(160deg, var(--cream-dark) 0%, var(--cream) 100%)`,
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease',
    }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '10px',
          letterSpacing: '0.25em',
          color: 'var(--gold)',
          textTransform: 'uppercase',
          marginBottom: '0.5rem',
        }}>
          Hadiah
        </p>
        <h2 style={{
          fontFamily: 'var(--font-primary)',
          fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
          fontWeight: 300,
          color: 'var(--brown)',
          marginBottom: '0.75rem',
        }}>
          Amplop Digital
        </h2>
        <FloralDivider style={{ marginBottom: '1rem' }} />

        <p style={{
          fontFamily: 'var(--font-primary)',
          fontStyle: 'italic',
          color: 'var(--text-muted)',
          fontSize: '0.95rem',
          lineHeight: 1.8,
          marginBottom: '2.5rem',
          maxWidth: 400,
          margin: '0 auto 2.5rem',
        }}>
          Doa restu Anda adalah hadiah terindah bagi kami. Namun jika Anda ingin memberikan hadiah, kami dengan rendah hati menerimanya melalui:
        </p>

        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          {config.rekening.map((rek, i) => (
            <RekeningCard key={i} rek={rek} />
          ))}
        </div>
      </div>
    </section>
  )
}
