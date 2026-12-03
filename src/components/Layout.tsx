import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { nav, SHOP } from '../data'

// function Header() {
//   const [solid, setSolid] = useState(false), [open, setOpen] = useState(false), { pathname } = useLocation()
//   useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
//   useEffect(() => { setOpen(false) }, [pathname])
//   const link = ({ isActive }: { isActive: boolean }) =>
//     `text-sm font-semibold transition hover:text-glow ${isActive ? 'text-glow [text-shadow:0_0_16px_rgba(240,193,95,.8)]' : 'text-white/85'}`
//   return (
//     <header className="fixed inset-x-0 top-0 z-50 px-3 md:px-6" style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}>
//       <div className={`mx-auto max-w-6xl rounded-full ring-1 ring-glow/40 backdrop-blur-xl transition shadow-[0_0_50px_-8px_rgba(240,193,95,.55)] ${solid || open ? 'bg-black/90' : 'bg-black/65'}`}>
//         <div className="flex items-center justify-between py-2 pl-5 pr-2 md:pl-7">
//           <Link to="/" aria-label="Mochamist home"><img src="/images/logo.webp" alt="Mochamist, misted for refresh" className="h-12 w-auto md:h-14" /></Link>
//           <nav className="hidden items-center gap-8 md:flex">{nav.map(n => <NavLink key={n.to} to={n.to} end className={link}>{n.label}</NavLink>)}</nav>
//           <a href={`https://wa.me/${SHOP.whatsapp}`} className="hidden rounded-full bg-gradient-to-b from-glow to-gold px-5 py-3 text-sm font-bold text-black shadow-[0_0_24px_-4px_rgba(240,193,95,.8)] transition hover:brightness-110 md:block">Order on WhatsApp</a>
//           <button className="mr-2 p-2 md:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
//             <span className="block h-0.5 w-7 bg-white" /><span className="mt-1.5 block h-0.5 w-7 bg-white" /><span className="mt-1.5 block h-0.5 w-5 bg-glow" />
//           </button>
//         </div>
//       </div>
//       {open && (
//         <nav className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl bg-black/95 p-6 ring-1 ring-glow/40 shadow-[0_0_50px_-8px_rgba(240,193,95,.45)] md:hidden">
//           {nav.map(n => <NavLink key={n.to} to={n.to} end className={({ isActive }) => `h-display py-2 text-4xl ${isActive ? 'text-glow' : 'text-white'}`}>{n.label}</NavLink>)}
//           <a href={`https://wa.me/${SHOP.whatsapp}`} className="mt-3 rounded-full bg-gradient-to-b from-glow to-gold py-3 text-center text-sm font-bold text-black">Order on WhatsApp</a>
//         </nav>
//       )}
//     </header>
//   )
// }

function Header() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false), { pathname } = useLocation()

  useEffect(() => {
    const f = () => setSolid(scrollY > 40)
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  // lock page scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { document.body.style.overflow = ''; removeEventListener('keydown', esc) }
  }, [open])

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
      isActive
        ? 'bg-glow/15 text-glow ring-1 ring-glow/40 shadow-[0_0_20px_-4px_rgba(240,193,95,.6)]'
        : 'text-white/80 hover:bg-white/10 hover:text-white'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 md:px-6" style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}>
      {/* dim backdrop behind the mobile menu */}
      {open && <div className="fixed inset-0 -z-10 bg-black/50 backdrop-blur-sm md:hidden" onClick={() => setOpen(false)} />}

      {/* gold gradient border */}
      <div className="mx-auto max-w-6xl rounded-full bg-gradient-to-r from-glow/70 via-glow/15 to-glow/70 p-px shadow-[0_10px_50px_-12px_rgba(240,193,95,.55)]">
        <div className={`flex items-center justify-between rounded-full pl-5 pr-2 backdrop-blur-xl transition-all duration-500 md:pl-7 ${solid || open ? 'bg-black/90 py-1.5' : 'bg-black/65 py-2.5'}`}>
          <Link to="/" aria-label="Mochamist home">
            <img
              src="/images/logo.webp"
              alt="Mochamist, misted for refresh"
              className={`w-auto transition-all duration-500 ${solid ? 'h-10 md:h-11' : 'h-12 md:h-14'}`}
            />
          </Link>

          {/* centered link capsule */}
          <nav className="hidden items-center gap-1 rounded-full bg-white/5 p-1 ring-1 ring-white/10 md:flex">
            {nav.map(n => <NavLink key={n.to} to={n.to} end className={link}>{n.label}</NavLink>)}
          </nav>

          {/* WhatsApp button with shine sweep */}
          <a
            href={`https://wa.me/${SHOP.whatsapp}`}
            className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-b from-glow to-gold px-5 py-3 text-sm font-bold text-black shadow-[0_0_24px_-4px_rgba(240,193,95,.8)] transition hover:-translate-y-0.5 hover:shadow-[0_0_34px_-2px_rgba(240,193,95,.95)] md:inline-flex"
          >
            <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/50 transition-transform duration-700 group-hover:translate-x-[400%]" />
            <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.4z" />
            </svg>
            <span className="relative">Order on WhatsApp</span>
          </a>

          {/* hamburger that turns into an X */}
          <button
            className="relative mr-1 grid h-11 w-11 place-items-center rounded-full bg-white/5 ring-1 ring-glow/30 md:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            <span className={`absolute h-0.5 w-5 bg-white transition duration-300 ${open ? 'rotate-45' : '-translate-y-1.5'}`} />
            <span className={`absolute h-0.5 w-5 bg-glow transition duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`absolute h-0.5 w-5 bg-white transition duration-300 ${open ? '-rotate-45' : 'translate-y-1.5'}`} />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <nav className="mx-auto mt-3 max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-b from-black/95 to-roast/95 p-6 ring-1 ring-glow/40 shadow-[0_20px_70px_-10px_rgba(240,193,95,.45)] backdrop-blur-xl md:hidden">
          <ul>
            {nav.map((n, i) => (
              <li key={n.to} className="menu-item border-b border-white/10 last:border-0" style={{ animationDelay: `${i * 70}ms` }}>
                <NavLink
                  to={n.to}
                  end
                  className={({ isActive }) => `flex items-baseline gap-4 py-3 ${isActive ? 'text-glow' : 'text-white'}`}
                >
                  <span className="text-xs font-bold text-glow/60">0{i + 1}</span>
                  <span className="h-display text-3xl">{n.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href={`https://wa.me/${SHOP.whatsapp}`}
            className="menu-item mt-5 flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-glow to-gold py-3.5 text-sm font-bold text-black shadow-[0_0_28px_-4px_rgba(240,193,95,.8)]"
            style={{ animationDelay: `${nav.length * 70}ms` }}
          >
            Order on WhatsApp
          </a>
          <p className="menu-item mt-4 text-center text-xs text-white/55" style={{ animationDelay: `${(nav.length + 1) * 70}ms` }}>
            {SHOP.phone}
          </p>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8">
        <div><img src="/images/logo.webp" alt="Mochamist" className="h-20 w-auto" /><p className="mt-4 max-w-xs text-sm text-white/65">Coffee, tea and a clean car, all in one stop at Mundoth, Ulliyeri.</p></div>
        <div><h3 className="h-display text-2xl text-glow">Explore</h3><ul className="mt-3 space-y-2 text-sm text-white/70">{nav.map(n => <li key={n.to}><Link className="hover:text-glow" to={n.to}>{n.label}</Link></li>)}</ul></div>
        <div><h3 className="h-display text-2xl text-glow">Find us</h3><p className="mt-3 text-sm text-white/70">{SHOP.address}</p><p className="mt-2 text-sm text-white/70">{SHOP.phone}</p>
          <p className="mt-2 text-sm text-glow">{SHOP.launch}</p><a className="mt-3 inline-block text-sm underline decoration-glow/50 underline-offset-4 hover:text-glow" href={SHOP.instagram}>Instagram</a></div>
      </div>
      <p className="border-t border-glow/20 py-5 text-center text-xs text-white/45">&copy; {new Date().getFullYear()} Mochamist. Misted for refresh.</p>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return <><Header /><main><Outlet /></main><Footer /></>
}