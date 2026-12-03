import { Photo, Reveal } from './ui'

const steps = [
  ['01', 'The samovar', 'Strong tea, milk and sugar come to a slow boil in a big steel samovar that stays hot all day, the way old tea shops always did it.'],
  ['02', 'Adicha chaya', 'The chai is poured from a height between two steel mugs, again and again, until it turns frothy, smooth and cool enough to sip.'],
  ['03', 'Sip with a snack', 'A glass of chai, a plate of pazham pori or unnakaya, and a few unhurried minutes. That is the whole ritual.'],
]

function Frame({ src, alt, caption, className = '' }: { src: string; alt: string; caption?: string; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-[2rem] ring-1 ring-glow/30 shadow-[0_24px_60px_-24px_rgba(240,193,95,.6)] ${className}`}>
      <Photo src={src} alt={alt} className="h-full w-full object-cover transition duration-1000 group-hover:scale-105" />
      {caption && (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/75 to-transparent" />
          <p className="h-display absolute bottom-4 left-5 text-xl text-glow md:text-2xl">{caption}</p>
        </>
      )}
    </div>
  )
}

export default function ChayaCulture() {
  return (
    <section className="bg-crema py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold text-gold">Chai culture</p>
          <h2 className="h-display mt-3 max-w-4xl text-4xl md:text-6xl">Poured high, sipped slow. The old way of chai.</h2>
          <p className="mt-5 max-w-2xl text-lg text-mist">
            A glass of chai is a pause in the day. It is where friends meet, news is shared and nobody is in a hurry. We keep the old style alive: a hot samovar, the long arc of the pulled chai, and a snack on the side.
          </p>
        </Reveal>

        {/* art grid */}
        <Reveal>
  <div className="mt-12 grid gap-4">
    {/* <Frame
      src="/images/chaya-pull.webp"
      alt="Tea master pulling chai between two steel mugs"
      caption="Adicha chaya"
      className="aspect-video w-full"
    /> */}
    <Frame
      src="/images/chaya-sip.webp"
      alt="A man savouring a hot glass of chai"
      caption=""
      className="aspect-video w-full"
    />
  </div>
</Reveal>

        {/* ritual steps + illustration */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_380px]">
          <ol className="space-y-4">
            {steps.map(([n, t, d], i) => (
              <Reveal key={n}>
                <li
                  className="group flex gap-5 rounded-3xl bg-white p-6 ring-1 ring-ink/5 shadow-[0_14px_44px_-24px_rgba(60,35,10,.4)] transition duration-500 hover:-translate-y-1 hover:ring-glow/70 hover:shadow-[0_24px_60px_-20px_rgba(240,193,95,.7)]"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <span className="h-display text-4xl text-gold">{n}</span>
                  <div>
                    <h3 className="h-display text-xl">{t}</h3>
                    <p className="mt-1 text-mist">{d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] bg-white p-3 ring-1 ring-glow/30 shadow-[0_24px_60px_-24px_rgba(240,193,95,.6)]">
              <Photo src="/images/chaya-illustration.webp" alt="Illustration of a glass of chai and the life around it" className="w-full rounded-[1.5rem]" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
