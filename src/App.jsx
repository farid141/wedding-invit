import { useState, useEffect } from 'react'
import { Cover } from './components/Cover'
import { Couple } from './components/Couple'
import { Countdown } from './components/Countdown'
import { Events } from './components/Events'
import { Gallery } from './components/Gallery'
import { RSVP } from './components/RSVP'
import { Amplop } from './components/Amplop'
import { Footer } from './components/Footer'
import { MusicPlayer } from './components/MusicPlayer'
import { AyatQuran } from './components/AyatQuran'

export default function App() {
  const [opened, setOpened] = useState(false)

  // Ambil nama tamu dari query param ?to=NamaTamu
  const guestName = new URLSearchParams(window.location.search).get('to') || ''

  const handleOpen = () => {
    setOpened(true)
    setTimeout(() => {
      document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <>
      {/* Cover / halaman depan */}
      <Cover guestName={guestName} onOpen={handleOpen} />

      {/* Konten undangan — muncul setelah dibuka */}
      {opened && (<div
        id="main-content"
        style={{
          opacity: opened ? 1 : 0,
          transition: 'opacity 0.8s ease',
          pointerEvents: opened ? 'auto' : 'none',
        }}
      >
        <AyatQuran />
        <Couple />
        <Events />
        {/* <Gallery /> */}
        <Amplop />
        <RSVP guestName={guestName} />
        <Footer />
      </div>)}

      {/* Floating music player */}
      {opened && <MusicPlayer />}
    </>
  )
}
