import { useEffect, useState } from "react";
import { Button, Reveal } from "../components/ui";
import { SHOP } from "../data";
import Story from "../components/Story";
import Services from "../components/Services";
import V60 from "../components/V60";
import MenuBoard from "../components/MenuBoard";
import ChayaCulture from "../components/ChayaCulture";

const carWashSoon = SHOP.carWash.status === "soon";

const washMessages = [
  "Loading the foam…",
  "Warming up the pressure washer…",
  "Polishing the water…",
  "Buffing the shine…",
  "Almost ready…",
];

function WashStatus() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % washMessages.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span aria-live="off" className="inline-block min-h-[1.5em]">
      {washMessages[i]}
    </span>
  );
}

const words = [
  "Kerala chaya",
  "V60 coffee",
  "Malabar snacks",
  carWashSoon ? "Car wash loading…" : "Car wash",
  "Sulaimani",
  "Hangout",
];

export default function Home() {
  return (
    <>
      {/* HERO: text at the top on phones, bottom-right on desktop */}
      <section className="relative flex min-h-[100svh] items-start overflow-hidden md:items-end">
        <img
          src="/images/hero.webp"
          alt="3D render of the Mochamist cafe and car wash"
          fetchPriority="high"
          className="drift absolute inset-0 h-full w-full object-cover object-[35%_85%] md:object-[50%_85%]"
        />
        {/* phones: white fade from the top, behind the text */}
        <div className="absolute inset-x-0 top-0 h-[80%] bg-gradient-to-b from-white/95 via-white/80 via-45% to-transparent md:hidden" />
        {/* desktop: light fade for the navbar */}
        <div className="absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-white/40 to-transparent md:block" />
        {/* desktop: side scrim, text sits on the right */}
        <div className="absolute inset-y-0 right-0 hidden w-4/5 bg-gradient-to-l from-white/95 via-white/75 via-40% to-transparent to-80% md:block" />
        {/* desktop: bottom fade */}
        <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-white/80 to-transparent md:block" />

        <div className="relative mx-auto flex w-full max-w-7xl justify-center px-5 pb-10 pt-28 text-ink sm:pt-32 md:justify-end md:px-8 md:pb-24 md:pt-36">
          <div className="w-full max-w-2xl text-center md:text-right">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-black/80 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-glow ring-1 ring-glow/50 backdrop-blur-md shadow-[0_8px_30px_-10px_rgba(240,193,95,.6)] sm:px-5 sm:text-sm sm:tracking-widest">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-glow" />
              <span className="truncate">Cafe &amp; car wash · Mundoth, Ulliyeri</span>
            </p>

            <h1 className="h-display mt-4 text-4xl min-[400px]:text-5xl sm:text-6xl lg:text-7xl xl:text-8xl">
              Misted
              <br />
              <span>for refresh.</span>
            </h1>

            {/* gold divider */}
            <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-gold to-transparent sm:mt-6 sm:w-28 md:ml-auto md:mr-0 md:bg-gradient-to-l md:from-gold md:via-gold md:to-transparent" />

            <p className="mx-auto mt-5 max-w-md text-base font-medium leading-relaxed text-ink sm:mt-6 sm:text-lg md:ml-auto md:mr-0 md:max-w-lg">
              Sip something good while your car shines.
            </p>

            {carWashSoon && (
              <p className="mt-2 text-sm font-semibold text-gold md:text-right">
                Cafe opens 11 December · Car wash loading…
              </p>
            )}

            <div className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-8 md:justify-end">
              <Button to="/menu">See the menu</Button>
              <Button to="/contact" solid={false}>
                Find us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div
        className="overflow-hidden bg-white py-3 text-black md:py-4"
        aria-hidden="true"
      >
        <div className="marquee flex w-max gap-8 whitespace-nowrap md:gap-12">
          {[...words, ...words].map((w, i) => (
            <span
              key={i}
              className="h-display flex items-center gap-8 text-lg sm:text-xl md:gap-12 md:text-2xl"
            >
              {w}
              <i className="h-2 w-2 rounded-full bg-glow" />
            </span>
          ))}
        </div>
      </div>

      <Story />
      <Services />

      {/* CAR WASH: loading */}
      {carWashSoon && (
        <section className="mx-auto max-w-7xl px-5 pb-6 md:px-8">
          <Reveal>
            <div className="flex flex-col items-center gap-5 rounded-3xl bg-ink px-6 py-8 text-center text-crema ring-1 ring-glow/30 md:flex-row md:justify-between md:px-10 md:text-left">
              <div className="w-full max-w-md">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-glow">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-glow" />
                  <WashStatus />
                </p>
                <h2 className="h-display mt-2 text-2xl sm:text-3xl md:text-4xl">
                  Car wash at Mochamist
                </h2>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-gold to-glow" />
                </div>
                <p className="mt-4 text-crema/80">
                  Setting up the bay. Have a chaya with us while your car's
                  turn gets ready.
                </p>
              </div>
              <Button
                href={`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(
                  "Hi, please let me know when the car wash starts."
                )}`}
                solid={false}
                onDark
              >
                Notify me
              </Button>
            </div>
          </Reveal>
        </section>
      )}

      <V60 />
      <ChayaCulture />

      {/* MENU */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <Reveal>
          <p className="text-sm font-semibold text-gold">The menu</p>
          <h2 className="h-display mt-3 max-w-3xl text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
            From nadan chaya to Malabar specials.
          </h2>
        </Reveal>
        <div className="mt-8 md:mt-12">
          <MenuBoard />
        </div>
      </section>

      {/* OPENING */}
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-crema ring-1 ring-glow/30 shadow-[0_0_60px_-15px_rgba(240,193,95,.45)] sm:p-8 md:rounded-[2rem] md:p-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-glow/15 blur-3xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_300px] md:gap-14">
            <Reveal className="text-center md:text-left">
              <h2 className="h-display text-3xl text-glow sm:text-4xl md:text-6xl">
                We open on 11 December.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-crema/80 md:mx-0 md:mt-5">
                Join us for the soft launch at Mundoth, Ulliyeri. The first cup
                is on a good day.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-8 md:justify-start">
                <Button to="/contact" onDark>
                  Get directions
                </Button>
                <Button
                  href={`https://wa.me/${SHOP.whatsapp}`}
                  solid={false}
                  onDark
                >
                  Message us
                </Button>
              </div>
            </Reveal>
            <img
              src="/images/poster-dec11.webp"
              alt="Mochamist soft launch poster, 11 December"
              className="mx-auto w-full max-w-[240px] rounded-2xl shadow-2xl ring-1 ring-glow/30 sm:max-w-[280px] md:mx-0 md:ml-auto md:max-w-[300px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}