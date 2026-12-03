import { useState } from 'react'
import { SHOP } from '../data'

export default function Contact() {
  const [name, setName] = useState(''), [msg, setMsg] = useState('')
  const send = () => open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(`Hi Mochamist, I am ${name}. ${msg}`)}`, '_blank')
  const field = 'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-mist/60 outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/15'
  const card = 'rounded-[2rem] bg-white p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,.25)] ring-1 ring-ink/10 md:p-8'
  const mapSrc = 'https://maps.google.com/maps?q=Mundoth%20Ulliyeri'

  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-36 md:px-8">
      {/* HEADING */}
      <header className="max-w-2xl">
        <span className="items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-gold">
          <span className="h-px w-8 bg-gold" /> Contact
        </span>
        <h1 className="h-display mt-4 text-6xl text-black md:text-8xl">Visit us</h1>
        
        <p className="mt-5 text-lg text-mist">{SHOP.address}.</p>
      </header>

      {/* QUICK ACTIONS */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Call', value: SHOP.phone, href: `tel:${SHOP.phone}` },
          { label: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${SHOP.whatsapp}` },
          { label: 'Directions', value: 'Open in Maps', href: mapSrc.replace('/maps?', '/maps?') },
        ].map(a => (
          <a
            key={a.label}
            href={a.href}
            target={a.label === 'Call' ? undefined : '_blank'}
            rel="noreferrer"
            className="group rounded-2xl bg-white px-5 py-4 ring-1 ring-ink/10 transition hover:-translate-y-0.5 hover:ring-gold hover:shadow-[0_12px_30px_-12px_rgba(240,193,95,.6)]"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-gold">{a.label}</p>
            <p className="mt-1 font-semibold text-ink">{a.value} <span className="inline-block transition group-hover:translate-x-1">→</span></p>
          </a>
        ))}
      </div>

      {/* FORM + MAP */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className={card}>
          <h2 className="text-2xl font-bold text-ink">Send a message</h2>
          <p className="mt-1 text-sm text-mist">It opens WhatsApp with your message ready to send.</p>
          <div className="mt-6 space-y-4">
            <label className="block text-sm font-semibold">Your name<input className={`${field} mt-2`} value={name} onChange={e => setName(e.target.value)} /></label>
            <label className="block text-sm font-semibold">Message<textarea rows={5} className={`${field} mt-2 resize-none`} placeholder="Table booking, order or a question" value={msg} onChange={e => setMsg(e.target.value)} /></label>
            <button onClick={send} disabled={!msg.trim()} className="w-full rounded-full bg-gradient-to-b from-glow to-gold px-7 py-3.5 text-sm font-bold text-black shadow-[0_0_28px_-4px_rgba(240,193,95,.75)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto">Send on WhatsApp</button>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] ring-1 ring-ink/10 shadow-[0_20px_60px_-30px_rgba(0,0,0,.25)]">
          <iframe title="Mochamist location map" loading="lazy" className="h-96 w-full border-0 lg:h-full lg:min-h-[28rem]" src={`${mapSrc}&output=embed`} />
        </div>
      </div>
    </section>
  )
}