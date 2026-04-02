import { useState, useRef, useEffect } from 'react'

// Ganti dengan URL file .mp3 Anda (bisa di-host di CDN atau Cloudinary)
const MUSIC_URL = 'https://rr2---sn-2uuxa3vh-cqve7.googlevideo.com/videoplayback?expire=1775059282&ei=8uzMaa3XAv6JzPsPw7-ygAs&ip=41.236.133.115&id=o-AKWxpSp6XGLy_hcyE7yP3HRemlFaRwGFBKAxAbBsCKbt&itag=251&source=youtube&requiressl=yes&xpc=EgVo2aDSNQ%3D%3D&rms=au%2Cau&bui=AUUZDGKgL8XJSNTNu7DZYUv6e0YNPjJ86Zfvpkf3LmNb9ciYFFYp5KyDg-X9VNZ_PpM83CDphOOflW7j&spc=jlWavfoVUbbUUXMgL1f9Uof9gCHpKCVvrO5ffBBzR8BTANiu&vprv=1&svpuc=1&mime=audio%2Fwebm&rqh=1&gir=yes&clen=5382766&dur=324.861&lmt=1717344206573410&keepalive=yes&fexp=51565115,51565681&c=ANDROID_VR&txp=4532434&sparams=expire%2Cei%2Cip%2Cid%2Citag%2Csource%2Crequiressl%2Cxpc%2Cbui%2Cspc%2Cvprv%2Csvpuc%2Cmime%2Crqh%2Cgir%2Cclen%2Cdur%2Clmt&sig=AHEqNM4wRQIgN35SU_akv1Kh5Dje-sXWMFm-yZHCEOCl5AfepdfeA58CIQDSuKIe8rwlBcR-J9ybz4iLzwTd_jNmLzsWCKGys-JVWQ%3D%3D&redirect_counter=1&rm=sn-25gyyy7s&rrc=104&req_id=18fddf10da8da3ee&cms_redirect=yes&cps=468&ipbypass=yes&met=1775037693,&mh=XA&mip=125.163.75.41&mm=31&mn=sn-2uuxa3vh-cqve7&ms=au&mt=1775037193&mv=m&mvi=2&pl=21&lsparams=cps,ipbypass,met,mh,mip,mm,mn,ms,mv,mvi,pl,rms&lsig=APaTxxMwRQIhAOMHPZbcgV3UcjJaQiilXVyFu53CRNaKPCy1R2Rsz2vHAiApUQm8_fJB89GzVKFDzKAZgWpkZ2gHsHwDrwHwmriE7A%3D%3D' // contoh: 'https://res.cloudinary.com/.../lagu.mp3'
const MUSIC_TITLE = 'Can\'t Help Falling in Love'

export function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 1500)
  }, [])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setPlaying(!playing)
  }

  if (!MUSIC_URL) return null

  return (
    <>
      {MUSIC_URL && <audio ref={audioRef} src={MUSIC_URL} loop />}
      <div style={{
        position: 'fixed',
        bottom: 24,
        right: 20,
        zIndex: 100,
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(20px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}>
        <button onClick={toggle} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 16px',
          background: 'var(--brown)',
          border: 'none',
          color: 'var(--cream)',
          cursor: 'pointer',
          fontFamily: 'var(--font-sans)',
          fontSize: '10px',
          letterSpacing: '0.1em',
          boxShadow: '0 4px 20px rgba(61,43,31,0.3)',
        }}>
          {/* music note icon */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {playing ? (
              <>
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </>
            ) : (
              <polygon points="5 3 19 12 5 21 5 3" />
            )}
          </svg>
          <span style={{
            maxWidth: '120px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            opacity: 0.7,
          }}>
            {playing ? MUSIC_TITLE : 'Putar Musik'}
          </span>
        </button>
      </div>
    </>
  )
}
