import { useCallback, useEffect, useRef, useState } from 'react'

const frames = Array.from({ length: 7 }, (_, index) => `/experiments/rahul-wave-${String(index + 1).padStart(2, '0')}.webp`)
const waveSequence = [1, 2, 3, 4, 2, 3, 4, 5, 0]

export default function WavingCharacter({ replayKey = 0 }: { replayKey?: number }) {
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const timers = useRef<number[]>([])
  const playingRef = useRef(false)

  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }, [])

  const wave = useCallback(() => {
    if (playingRef.current) return
    clearTimers()
    if (reducedMotion) {
      setFrame(2)
      timers.current.push(window.setTimeout(() => setFrame(0), 900))
      return
    }
    playingRef.current = true
    setPlaying(true)
    waveSequence.forEach((nextFrame, index) => {
      timers.current.push(window.setTimeout(() => setFrame(nextFrame), index * 155))
    })
    timers.current.push(window.setTimeout(() => {
      setFrame(0)
      setPlaying(false)
      playingRef.current = false
    }, waveSequence.length * 155 + 100))
  }, [clearTimers, reducedMotion])

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReducedMotion(media.matches)
    media.addEventListener('change', updateMotion)
    return () => {
      media.removeEventListener('change', updateMotion)
      clearTimers()
    }
  }, [clearTimers])

  useEffect(() => {
    const preload = frames.map(src => { const image = new Image(); image.src = src; return image })
    void preload
    if (!reducedMotion) {
      const timer = window.setTimeout(wave, 850)
      return () => { window.clearTimeout(timer); clearTimers() }
    }
  }, [replayKey, reducedMotion, wave, clearTimers])

  useEffect(() => {
    if (playing || reducedMotion) return
    const blink = window.setTimeout(() => {
      setFrame(6)
      const reopen = window.setTimeout(() => setFrame(0), 170)
      timers.current.push(reopen)
    }, 5200)
    return () => window.clearTimeout(blink)
  }, [playing, reducedMotion, replayKey])

  return <button
    type="button"
    className={`wave-character${playing ? ' is-waving' : ''}`}
    onPointerEnter={event => { if (event.pointerType === 'mouse') wave() }}
    onFocus={wave}
    onClick={wave}
    aria-label="Rahul’s portrait. Hover over it or activate it to see him wave."
  >
    <img src={frames[frame]} alt="" draggable={false} />
    <span className="wave-speech" aria-hidden="true">Hi there!</span>
  </button>
}
