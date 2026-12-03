import { Link } from 'react-router-dom'
import { Photo, Reveal } from './ui'

const S = [
  { t: 'Coffee & Tea House', d: 'Kerala chaya, filter coffee, V60 pour overs and Malabar snacks, made fresh all day.', img: '/images/dusk.webp', to: '/menu' },
  { t: 'Car Wash Centre', d: 'A careful wash in covered bays while you relax. Ask us about interior cleaning and accessories.', img: '/images/garden.webp', to: '/contact' },
]
export default function Services() {
  return (
    <section className="bg-crema py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold text-gold">Services</p>
          <h2 className="h-display mt-3 max-w-3xl text-4xl md:text-6xl">Two things done well, one place to hang out.</h2>
        </Reveal>

        <div className="mt-12 flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
          {S.map(s => (
            <Link
              key={s.t}
              to={s.to}
              className="group relative min-h-96 flex-1 overflow-hidden rounded-[2rem] ring-1 ring-ink/5 transition-[flex,box-shadow] duration-700 hover:shadow-[0_30px_70px_-20px_rgba(240,193,95,.75)] hover:ring-glow/70 lg:hover:flex-[1.5]"
            >
              <Photo src={s.img} alt={s.t} className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9">
                <h3 className="h-display text-2xl md:text-4xl">{s.t}</h3>
                <p className="mt-3 max-w-md text-white/85">{s.d}</p>
                <span className="mt-5 block h-0.5 w-0 rounded-full bg-gradient-to-r from-glow to-gold transition-all duration-500 group-hover:w-24" />
              </div>
            </Link>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 grid items-center gap-6 rounded-[2rem] bg-ink p-8 text-crema ring-1 ring-glow/30 shadow-[0_0_60px_-15px_rgba(240,193,95,.45)] md:grid-cols-3 md:p-12">
            <h3 className="h-display text-2xl text-glow md:text-3xl">Wash here. Hang out here.</h3>
            <p className="text-crema/80 md:col-span-2">Drop your car at the wash bay, then settle into the cafe with a cup. Work on your laptop, meet a friend, or just watch the road. By the time your drink is finished, your car is ready.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}