import MenuBoard from '../components/MenuBoard'

export default function Menu() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 pt-36 md:px-8">
      <h1 className="h-display text-6xl md:text-8xl">The menu</h1>
      <p className="mb-10 mt-4 max-w-xl text-mist">Everything is made fresh to order. Ask us about today&rsquo;s specials.</p>
      <MenuBoard />
    </section>
  )
}