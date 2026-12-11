import { useEffect, useRef, useState, type CSSProperties } from 'react'

export const Zap = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21l1.500-4.800A9 9 0 1 1 8 19.600L3 21Z" />
    <path d="M9 8.500c0 3.500 3 6.500 6.500 6.500" />
  </svg>
)

export function Video() {
  const ref = useRef<HTMLVideoElement>(null)
  const parado = useRef(false)
  const [tocando, setTocando] = useState(false)

  useEffect(() => {
    const v = ref.current!
    const economia = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    parado.current = matchMedia('(prefers-reduced-motion: reduce)').matches || !!economia
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause()
      else if (!parado.current) v.play().catch(() => {})
    }, { threshold: 0.35 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const alternar = () => {
    const v = ref.current!
    parado.current = !v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <div className="levelai-celular">
      <div className="quadro">
        <video ref={ref} src="/video/levelai.mp4" poster="/img/levelai-poster-480.avif" width={480} height={960} muted loop playsInline preload="none"
          onPlay={() => setTocando(true)} onPause={() => setTocando(false)} aria-label="Gravação da página da LevelAI rolando no celular" />
      </div>
      <button type="button" className="fio" onClick={alternar}>{tocando ? 'Pausar a gravação' : 'Ver a página rolando'}</button>
    </div>
  )
}

/* ---------- passagens: uma peça de loja por fronteira, só desenho ---------- */

export const Toldo = () => (
  <div className="toldo" aria-hidden="true">
    <div className="toldo-sombra" />
    <div className="toldo-lona"><div className="toldo-saia" /></div>
    <div className="toldo-tubo" />
  </div>
)

export const Vaivem = () => <div className="vaivem" aria-hidden="true"><div className="vaivem-folha" /><div className="vaivem-folha" /></div>

export const Papel = () => <div className="papel" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <div key={i} />)}</div>

// onde cada lâmpada pende do fio, de 0 a 1
const LAMPADAS = Array.from({ length: 9 }, (_, i) => (i + .5) / 9)
export const Varal = () => (
  <div className="varal" aria-hidden="true">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0Q50 200 100 0" /></svg>
    {LAMPADAS.map(x => <div key={x} className="lampada" style={{ left: `${(x * 100).toFixed(2)}%`, '--y': (4 * x * (1 - x)).toFixed(3) } as CSSProperties}><i /></div>)}
  </div>
)

export const Grade = () => <svg className="grade" aria-hidden="true"><path className="grade-xis" /><path className="grade-barra" /><path className="grade-brilho" /></svg>
