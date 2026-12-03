import { Button, Reveal } from "../components/ui";
import { SHOP } from "../data";
import Story from "../components/Story";
import Services from "../components/Services";
import V60 from "../components/V60";
import MenuBoard from "../components/MenuBoard";
import ChayaCulture from "../components/ChayaCulture";

const words = [
  "Kerala chaya",
  "V60 coffee",
  "Malabar snacks",
  "Car wash",
  "Sulaimani",
  "Hangout",
];

export default function Home() {
  return (
    <>
      {/* <section className="relative flex min-h-[100svh] items-end overflow-hidden">
  <img
    src="/images/hero.webp"
    alt="3D render of the Mochamist cafe and car wash"
    fetchPriority="high"
    className="drift absolute inset-0 h-full w-full object-cover object-[50%_85%]"
  />
  
  <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />
  <div className="absolute inset-0 bg-gradient-to-l from-ink/70 via-ink/20 to-transparent" />
  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />

  <div className="relative mx-auto flex w-full max-w-7xl justify-end px-5 pb-12 pt-36 md:px-8 md:pb-20">
    <div className="max-w-2xl rounded-[2rem] bg-black/40 p-7 text-white ring-1 ring-glow/30 backdrop-blur-md shadow-[0_0_60px_-15px_rgba(240,193,95,.45)] md:p-12">
      <p className="inline-flex items-center gap-2 rounded-full bg-black/40 px-4 py-1.5 text-sm font-semibold text-glow ring-1 ring-glow/40">
        <span className="h-1.5 w-1.5 rounded-full bg-glow" />
        {SHOP.launch}
      </p>
      <h1 className="h-display mt-5 text-5xl [text-shadow:0_2px_30px_rgba(0,0,0,.35)] sm:text-6xl xl:text-8xl">
        Misted<br />
        <span className="gold-text">for refresh.</span>
      </h1>
      <div className="mt-6 h-px w-24 bg-gradient-to-r from-glow to-transparent" />
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
        A premium cafe and car wash centre at Mundoth, Ulliyeri. Sip something good while your car shines.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button to="/menu" onDark>See the menu</Button>
        <Button to="/contact" solid={false} onDark>Find us</Button>
      </div>
    </div>
  </div>
</section> */}

      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <img
          src="/images/hero.webp"
          alt="3D render of the Mochamist cafe and car wash"
          fetchPriority="high"
          className="drift absolute inset-0 h-full w-full object-cover object-[50%_85%]"
        />
        {/* top fade for the navbar */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/40 to-transparent" />
        {/* right scrim */}
        <div className="absolute inset-y-0 right-0 w-full bg-gradient-to-l from-white/95 via-white/75 via-40% to-transparent to-80% md:w-4/5" />
        {/* bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/80 to-transparent" />

        {/* rotating seal, bottom left (desktop only) */}

        <div className="relative mx-auto flex w-full max-w-7xl justify-end px-5 pb-16 pt-36 text-ink md:px-8 md:pb-24">
          <div className="max-w-2xl text-right">
            <p className="inline-flex items-center gap-2 rounded-full bg-black/80 px-5 py-2 text-sm font-bold uppercase tracking-widest text-glow ring-1 ring-glow/50 backdrop-blur-md shadow-[0_8px_30px_-10px_rgba(240,193,95,.6)]">
              <span className="h-1.5 w-1.5 rounded-full bg-glow" />
              Cafe &amp; car wash · Mundoth, Ulliyeri
            </p>

            <h1 className="h-display mt-4 text-5xl sm:text-6xl xl:text-8xl">
              Misted
              <br />
              <span className="">for refresh.</span>
            </h1>

            {/* gold divider */}
            <div className="ml-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-l from-gold to-transparent" />

            <p className="ml-auto mt-6 max-w-lg text-lg font-medium leading-relaxed text-ink">
              Sip something good while your car shines.
            </p>

            <div className="mt-8 flex flex-wrap justify-end gap-3">
              <Button to="/menu">See the menu</Button>
              <Button to="/contact" solid={false}>
                Find us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div
        className="overflow-hidden bg-white py-4 text-black"
        aria-hidden="true"
      >
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[...words, ...words].map((w, i) => (
            <span
              key={i}
              className="h-display flex items-center gap-12 text-2xl"
            >
              {w}
              <i className="h-2 w-2 rounded-full bg-glow" />
            </span>
          ))}
        </div>
      </div>

      <Story />
      <Services />
      <V60 />


      
      {/* <section className="relative isolate overflow-hidden md:aspect-video">
  <img
    src="/images/section-bg.webp"
    alt="Tea stall and car wash at sunset"
    loading="lazy"
    className="block h-full w-full object-cover md:absolute md:inset-0"
  />

  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />

  <div className="absolute inset-0 flex items-center justify-end px-5 md:px-12">
    <div className="max-w-md text-right text-white [text-shadow:0_2px_24px_rgba(0,0,0,.45)]">
      <h2 className="h-display text-3xl md:text-5xl">Sip. Shine. Repeat.</h2>
      <p className="mt-3 text-white/90">Your tea is poured while your car gets its shine.</p>
    </div>
  </div>
</section> */}

      <ChayaCulture />

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Reveal>
          <p className="text-sm font-semibold text-gold">The menu</p>
          <h2 className="h-display mt-3 max-w-3xl text-5xl md:text-7xl">
            From nadan chaya to Malabar specials.
          </h2>
        </Reveal>
        <div className="mt-12">
          <MenuBoard />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink p-8 text-crema ring-1 ring-glow/30 shadow-[0_0_60px_-15px_rgba(240,193,95,.45)] md:p-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-glow/15 blur-3xl" />
          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_300px] md:gap-14">
            <Reveal className="text-center md:text-left">
              <h2 className="h-display text-4xl text-glow md:text-6xl">
                We open on 11 December.
              </h2>
              <p className="mx-auto mt-5 max-w-md text-crema/80 md:mx-0">
                Join us for the soft launch at Mundoth, Ulliyeri. The first cup
                is on a good day.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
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
              className="mx-auto w-full max-w-[300px] rounded-2xl shadow-2xl ring-1 ring-glow/30 md:mx-0 md:ml-auto"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

// function Seal({
//   text,
//   id,
//   reverse = false,
//   gold = false,
//   children,
// }: {
//   text: string;
//   id: string;
//   reverse?: boolean;
//   gold?: boolean;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="relative h-36 w-36 drop-shadow-[0_10px_30px_rgba(0,0,0,.35)]">
//       <svg
//         viewBox="0 0 200 200"
//         className={`absolute inset-0 h-full w-full ${reverse ? "spin-reverse" : "spin-slow"}`}
//         aria-hidden="true"
//       >
//         <defs>
//           <path
//             id={id}
//             d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
//           />
//         </defs>
//         <circle
//           cx="100"
//           cy="100"
//           r="98"
//           fill={gold ? "#f0c15f" : "rgba(10,8,6,.88)"}
//           stroke={gold ? "#9c6f16" : "#f0c15f"}
//           strokeOpacity=".7"
//         />
//         <circle
//           cx="100"
//           cy="100"
//           r="56"
//           fill="none"
//           stroke={gold ? "#0a0806" : "#f0c15f"}
//           strokeOpacity=".25"
//         />
//         <text
//           fill={gold ? "#0a0806" : "#f0c15f"}
//           fontSize="16"
//           fontWeight="700"
//           style={{ fontFamily: "Quicksand, sans-serif" }}
//         >
//           <textPath href={`#${id}`} textLength="480" lengthAdjust="spacing">
//             {text}
//           </textPath>
//         </text>
//       </svg>
//       <div
//         className={`absolute inset-0 grid place-items-center ${gold ? "text-ink" : "text-glow"}`}
//       >
//         {children}
//       </div>
//     </div>
//   );
// }

// const iconProps = {
//   width: 44,
//   height: 44,
//   viewBox: "0 0 24 24",
//   fill: "none",
//   stroke: "currentColor",
//   strokeWidth: 1.6,
//   strokeLinecap: "round" as const,
//   strokeLinejoin: "round" as const,
// };

// const CupIcon = () => (
//   <svg {...iconProps}>
//     <path d="M4 10h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-4z" />
//     <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16" />
//     <path d="M8 3v3M12 3v3" />
//   </svg>
// );

// const CarIcon = () => (
//   <svg {...iconProps}>
//     <path d="M3 16v-3l2-5h14l2 5v3z" />
//     <path d="M3 13h18" />
//     <circle cx="7.5" cy="17.5" r="1.8" />
//     <circle cx="16.5" cy="17.5" r="1.8" />
//     <path d="M12 2.5c-1 1.2-1.6 2-1.6 2.8a1.6 1.6 0 0 0 3.2 0c0-.8-.6-1.6-1.6-2.8z" />
//   </svg>
// );
