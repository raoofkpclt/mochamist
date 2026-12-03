import { Link } from 'react-router-dom'
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.12 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${on ? 'in' : ''} ${className}`}>{children}</div>
}

// Shows your photo; if the file is not added yet, shows a tidy placeholder with the file path.
export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div className={`grid place-items-center bg-gradient-to-br from-glow/25 to-crema p-4 text-center text-xs text-mist ${className}`}><span>Add photo<br /><code className="break-all">{src}</code></span></div>
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={className} />
}

export function Tilt({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: MouseEvent) => {
    const el = ref.current; if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`
  }
  return (
    <div style={{ perspective: 1200 }} onMouseMove={move} onMouseLeave={() => { if (ref.current) ref.current.style.transform = '' }}>
      <div ref={ref} className="overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-25px_rgba(235,189,95,.55)] ring-1 ring-glow/40 transition-transform duration-200 ease-out" style={{ transformStyle: 'preserve-3d' }}>
        <img src={src} alt={alt} loading="lazy" className="block w-full" />
      </div>
    </div>
  )
}

export function Button({ href, to, children, solid = true, onDark = false }: { href?: string; to?: string; children: ReactNode; solid?: boolean; onDark?: boolean }) {
  const look = solid
    ? 'bg-gradient-to-b from-glow to-gold text-black shadow-[0_0_28px_-4px_rgba(240,193,95,.75)] hover:-translate-y-0.5 hover:shadow-[0_0_40px_-2px_rgba(240,193,95,.95)] hover:brightness-110'
    : onDark
      ? 'border border-white/70 text-white hover:-translate-y-0.5 hover:bg-white hover:text-ink'
      : 'border border-ink/30 text-ink hover:-translate-y-0.5 hover:border-gold hover:text-gold'
  const c = `inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-bold tracking-wide transition duration-300 ${look}`
  return href
    ? <a href={href} className={c} target="_blank" rel="noreferrer">{children}</a>
    : <Link to={to!} className={c}>{children}</Link>
}
