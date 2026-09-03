import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { config } from '../utils/config'
import { FloralDivider } from './Ornament'

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  background: 'var(--white)',
  border: '0.5px solid var(--border)',
  borderRadius: 0,
  fontFamily: 'var(--font-primary)',
  fontSize: '1rem',
  color: 'var(--text)',
  outline: 'none',
  transition: 'border-color 0.2s',
}

export function RSVP({ guestName }) {
  const [ref, visible] = useScrollReveal()
  const [form, setForm] = useState({
    name: guestName || '',
    attendance: '',
    guests: '1',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.name || !form.attendance) return

    setStatus('loading')
    try {
      // Kirim ke Google Apps Script
      // Jika belum setup, buka README.md untuk panduan
      if (config.rsvpWebhookUrl.includes('YOUR_SCRIPT_ID')) {
        // Mode demo — simulasi sukses
        await new Promise(r => setTimeout(r, 1200))
        setStatus('success')
        return
      }

      await fetch(config.rsvpWebhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, timestamp: new Date().toISOString() }),
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section ref={ref} style={{
      padding: '5rem 2rem',
      background: 'var(--cream)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease',
    }}>
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '10px',
          letterSpacing: '0.25em',
          color: 'var(--gold)',
          textTransform: 'uppercase',
          textAlign: 'center',
          marginBottom: '0.5rem',
        }}>
          Konfirmasi Kehadiran
        </p>
        <h2 style={{
          fontFamily: 'var(--font-primary)',
          fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
          fontWeight: 300,
          color: 'var(--brown)',
          textAlign: 'center',
          marginBottom: '0.75rem',
        }}>
          RSVP
        </h2>
        <FloralDivider style={{ marginBottom: '2.5rem' }} />

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: 56, height: 56,
              border: '0.5px solid var(--gold)',
              borderRadius: '50%',
              margin: '0 auto 1.5rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--gold)',
              fontSize: '1.4rem',
            }}>✓</div>
            <h3 style={{ fontFamily: 'var(--font-primary)', fontSize: '1.6rem', fontWeight: 300, color: 'var(--brown)', marginBottom: '0.75rem' }}>
              Terima kasih!
            </h3>
            <p style={{ fontFamily: 'var(--font-primary)', fontStyle: 'italic', color: 'var(--text-muted)', lineHeight: 1.7 }}>
              {form.attendance === 'hadir'
                ? 'Kami sangat senang Anda dapat hadir. Sampai jumpa di hari bahagia kami!'
                : 'Doa dan restu Anda sangat berarti bagi kami.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Nama Lengkap</label>
              <input
                name="name" value={form.name} onChange={handleChange}
                placeholder="Nama Anda"
                required style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                onBlur={e => e.target.style.borderColor = 'rgba(184,150,106,0.25)'}
              />
            </div>

            <div>
              <label style={labelStyle}>Kehadiran</label>
              <div style={{ display: 'flex', gap: 10 }}>
                {['hadir', 'tidak hadir'].map(opt => (
                  <label key={opt} style={{
                    flex: 1, padding: '12px',
                    border: `0.5px solid ${form.attendance === opt ? 'var(--gold)' : 'var(--border)'}`,
                    background: form.attendance === opt ? 'var(--cream-dark)' : 'var(--white)',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11px',
                    letterSpacing: '0.12em',
                    textTransform: 'capitalize',
                    color: form.attendance === opt ? 'var(--brown)' : 'var(--text-muted)',
                    transition: 'all 0.2s',
                  }}>
                    <input
                      type="radio" name="attendance" value={opt}
                      checked={form.attendance === opt}
                      onChange={handleChange}
                      style={{ display: 'none' }}
                    />
                    {opt === 'hadir' ? '✦ Hadir' : '✦ Tidak Hadir'}
                  </label>
                ))}
              </div>
            </div>

            {form.attendance === 'hadir' && (
              <div>
                <label style={labelStyle}>Jumlah Tamu</label>
                <select name="guests" value={form.guests} onChange={handleChange}
                  style={{ ...inputStyle, cursor: 'pointer' }}>
                  {Array.from({ length: config.maxGuests || 5 }, (_, i) => i + 1).map(n => (
                    <option key={n} value={n}>{n} orang</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label style={labelStyle}>Ucapan & Doa (opsional)</label>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                placeholder="Sampaikan ucapan dan doa terbaik Anda..."
                rows={3}
                style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                onFocus={e => e.target.style.borderColor = 'var(--gold)'}
                onBlur={e => e.target.style.borderColor = 'rgba(184,150,106,0.25)'}
              />
            </div>

            <button type="submit" disabled={status === 'loading'} style={{
              padding: '14px',
              background: status === 'loading' ? 'var(--cream-dark)' : 'var(--brown)',
              border: 'none',
              color: status === 'loading' ? 'var(--text-muted)' : 'var(--cream)',
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: status === 'loading' ? 'wait' : 'pointer',
              transition: 'all 0.3s',
              marginTop: '8px',
            }}>
              {status === 'loading' ? 'Mengirim...' : 'Kirim Konfirmasi'}
            </button>

            {status === 'error' && (
              <p style={{ color: '#c0392b', fontSize: '0.85rem', textAlign: 'center', fontStyle: 'italic' }}>
                Terjadi kesalahan. Silakan coba lagi.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}

const labelStyle = {
  display: 'block',
  fontFamily: 'var(--font-sans)',
  fontSize: '10px',
  letterSpacing: '0.15em',
  textTransform: 'uppercase',
  color: 'var(--text-muted)',
  marginBottom: '8px',
}
