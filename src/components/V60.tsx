import { useEffect, useState } from 'react'
import { Reveal, Tilt } from './ui'

const steps = [
  { at: 0, t: 'Bloom', w: '30 g', d: 'Pour 30 g of water in gentle circles. The coffee swells and releases gas.' },
  { at: 45, t: 'First pour', w: '120 g', d: 'Pour slowly in spirals to 120 g, keeping the bed level.' },
  { at: 75, t: 'Second pour', w: '200 g', d: 'Continue to 200 g with a steady, even stream.' },
  { at: 105, t: 'Final pour', w: '250 g', d: 'Finish at 250 g. A light swirl flattens the coffee bed.' },
  { at: 150, t: 'Drawdown', w: 'Serve', d: 'Let it drip through, then swirl the server and pour. Aim to finish near 3:00.' },
]
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function V60() {
  const [sec, setSec] = useState(0), [run, setRun] = useState(false)
  useEffect(() => {
    if (!run) return
    const id = setInterval(() => setSec(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [run])
  useEffect(() => { if (sec >= 180) setRun(false) }, [sec])
  const active = run || sec > 0 ? steps.reduce((a, s, i) => (sec >= s.at ? i : a), 0) : -1
  return (
    <section className="bg-roast py-24 text-crema">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[360px_1fr]">
        <Reveal><div className="mx-auto max-w-xs"><Tilt src="/images/v60.webp" alt="V60 pour over coffee on a scale" /></div></Reveal>
        <Reveal>
          <p className="text-sm font-semibold text-glow">The V60 ritual</p>
          <h2 className="h-display mt-3 text-4xl md:text-6xl">Slow coffee, poured by hand.</h2>
          <p className="mt-5 max-w-xl text-lg text-crema/75">Clean, bright and aromatic. Brew along with us: press start and follow the pour.</p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm">
            {['15 g coffee', '250 g water', '93 C', 'Medium fine', '3 min'].map(c => (
              <li key={c} className="rounded-full border border-glow/40 px-4 py-1.5 text-glow">{c}</li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span className="h-display w-32 text-4xl text-glow tabular-nums md:w-36 md:text-5xl">{fmt(sec)}</span>
            <button onClick={() => setRun(!run)} className="rounded-full bg-gradient-to-b from-glow to-gold px-6 py-3 text-sm font-bold text-black shadow-[0_0_28px_-4px_rgba(240,193,95,.75)] transition hover:brightness-110">
              {run ? 'Pause' : sec ? 'Resume' : 'Start brew'}
            </button>
            <button onClick={() => { setRun(false); setSec(0) }} className="text-sm underline underline-offset-4 hover:text-glow">Reset</button>
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-glow transition-all duration-1000 ease-linear" style={{ width: `${Math.min(sec / 180, 1) * 100}%` }} />
          </div>

          <ol className="mt-8 space-y-3">
            {steps.map((s, i) => (
              <li key={s.t} className={`flex gap-4 rounded-2xl p-4 transition duration-300 hover:-translate-y-0.5 hover:ring-glow/60 ${i === active ? 'bg-glow/15 ring-1 ring-glow' : 'ring-1 ring-white/10'}`}>
                <span className="h-display w-16 shrink-0 text-lg text-glow">{fmt(s.at)}</span>
                <div className="flex-1">
                  <h3 className="font-bold">{s.t} <span className="text-glow">{s.w}</span></h3>
                  <p className="mt-1 text-sm text-crema/70">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}