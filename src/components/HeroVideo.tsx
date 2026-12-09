import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import shoppingVideo from '../assets/hero-shopping.mp4'

export function HeroVideo({ poster }: { poster: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const applyPreference = () => { const allowed = !motion.matches && !connection?.saveData; setEnabled(allowed); if (!allowed) setPlaying(false) }
    applyPreference()
    motion.addEventListener('change', applyPreference)
    return () => motion.removeEventListener('change', applyPreference)
  }, [])

  const toggle = () => {
    if (!enabled) { setEnabled(true); return }
    if (video.current?.paused) void video.current.play().catch(() => setPlaying(false))
    else video.current?.pause()
  }

  return <>
    <img src={poster} alt="A curated fashion collection"/>
    {enabled && !failed && <video ref={video} className="hero-video" src={shoppingVideo} poster={poster} muted loop autoPlay playsInline preload="metadata" aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setFailed(true); setPlaying(false) }}/>} 
    {!failed && <button type="button" className="hero-video-control" onClick={toggle} aria-label={playing ? 'Pause background video' : 'Play background video'}>{playing ? <Pause size={15} fill="currentColor"/> : <Play size={15} fill="currentColor"/>}<span>{playing ? 'Pause film' : 'Play film'}</span></button>}
  </>
}
