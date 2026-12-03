import { useState } from 'react'
import { SHOP } from '../data'

export default function Contact() {
  const [name, setName] = useState(''), [msg, setMsg] = useState('')
  const send = () => open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(`Hi Mochamist, I am ${name}. ${msg}`)}`, '_blank')
  const field = 'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-mist/60 focus:border-gold'
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-36 md:px-8">
      <h1 className="h-display text-6xl md:text-8xl">Visit us</h1>
      <p className="mt-4 text-mist">{SHOP.address}. {SHOP.launch}.</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <label className="block text-sm font-semibold">Your name<input className={`${field} mt-2`} value={name} onChange={e => setName(e.target.value)} /></label>
          <label className="block text-sm font-semibold">Message<textarea rows={5} className={`${field} mt-2`} placeholder="Table booking, order or a question" value={msg} onChange={e => setMsg(e.target.value)} /></label>
          <button onClick={send} disabled={!msg.trim()} className="rounded-full bg-gradient-to-b from-glow to-gold px-7 py-3.5 text-sm font-bold text-black shadow-[0_0_28px_-4px_rgba(240,193,95,.75)] transition hover:brightness-110 disabled:opacity-40">Send on WhatsApp</button>
          <p className="text-sm text-mist">Or call {SHOP.phone}</p>
        </div>
        <iframe title="Mochamist location map" loading="lazy" className="h-96 w-full rounded-[2rem] border-0 ring-1 ring-ink/10" src="https://maps.google.com/maps?q=Mundoth%20Ulliyeri&output=embed" />
      </div>
    </section>
  )
}