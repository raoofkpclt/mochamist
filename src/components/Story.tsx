import { Photo, Reveal } from "./ui";
import { SHOP } from "../data";

export default function Story() {
  const carWashSoon = SHOP.carWash.status === "soon";

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:px-8 lg:grid-cols-[1.05fr_1fr]">
      <Reveal>
        <p className="text-sm font-semibold text-gold">Our story</p>
        <h2 className="h-display mt-3 text-4xl md:text-6xl">
          A cup, a road, and a reason to stay.
        </h2>
        <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-mist">
          <p>
            Mochamist began with a simple question: why should waiting for your
            car be boring? Our logo says it, a steering wheel, a steaming cup
            and a road running between two leaves.
          </p>
          {carWashSoon ? (
            <p>
              So we are building one place with two halves. A cafe where the tea
              is strong, the coffee is hand brewed and the Malabar snacks come
              out hot. And a car wash centre next door, which is still loading.
              When it is ready, your car will shine while you sit back and enjoy
              yourself.
            </p>
          ) : (
            <p>
              So we built one place with two halves. A cafe where the tea is
              strong, the coffee is hand brewed and the Malabar snacks come out
              hot. And a car wash centre next door, so while your car shines,
              you sit back and enjoy yourself.
            </p>
          )}
          <p>
            Friends meet here, families stop on the way, and strangers leave
            with a favourite order. That is the hangout we wanted to make.
          </p>
        </div>
      </Reveal>

      <Reveal className="relative">
        {/* main image */}
        <div className="group overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-ink/5 transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-20px_rgba(240,193,95,.75)] hover:ring-glow/70">
          <Photo
            src="/images/dusk.webp"
            alt="Mochamist cafe lit up at dusk"
            className="w-full transition duration-700 group-hover:scale-110 group-hover:brightness-105"
          />
        </div>

        {/* small overlapping image */}
        <div className="group absolute -bottom-10 -left-4 z-10 hidden w-1/2 rotate-[-4deg] overflow-hidden rounded-2xl border-8 border-white shadow-2xl transition duration-500 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_30px_70px_-20px_rgba(240,193,95,.75)] md:block">
          <Photo
            src="/images/tree.webp"
            alt="Cafe and car wash with the shade tree"
            className="w-full transition duration-700 group-hover:scale-110 group-hover:brightness-105"
          />
        </div>
      </Reveal>
    </section>
  );
}