import { useState } from 'react'

const pics = [
  ['hero', 'Front view render'], ['dusk', 'The cafe at dusk'], ['tree', 'Under the shade tree'],
  ['poster-launch', 'Soft launch poster'], ['garden', 'Garden side view'], ['poster-dec11', 'Opening day poster'],
]
export default function Gallery() {
  const [big, setBig] = useState<string | null>(null)
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-36 md:px-8">
      <h1 className="h-display text-6xl md:text-8xl">Gallery</h1>
      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {pics.map(([f, alt]) => (
          <button key={f} onClick={() => setBig(f)} className="mb-4 block w-full overflow-hidden rounded-2xl ring-1 ring-ink/10 transition hover:ring-gold">
            <img src={`/images/${f}.webp`} alt={alt} loading="lazy" className="w-full transition duration-500 hover:scale-105" />
          </button>
        ))}
      </div>
      {big && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[60] grid place-items-center bg-ink/95 p-4" onClick={() => setBig(null)}>
          <img src={`/images/${big}.webp`} alt="" className="max-h-[88vh] rounded-xl" />
          <button className="absolute right-5 top-5 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-white" onClick={() => setBig(null)}>Close</button>
        </div>
      )}
    </section>
  )
}