import { useState } from "react";
import { menu } from "../data";
import { Photo } from "./ui";

const slug = (n: string) =>
  n
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function MenuBoard() {
  const tabs = Object.keys(menu),
    [tab, setTab] = useState(tabs[0]);
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={k === tab}
            onClick={() => setTab(k)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 ${
              k === tab
                ? "bg-black text-glow shadow-[0_0_24px_-4px_rgba(240,193,95,.7)] ring-1 ring-glow/50"
                : "bg-white text-ink ring-1 ring-ink/10 hover:text-gold hover:ring-gold hover:shadow-[0_0_20px_-6px_rgba(240,193,95,.8)]"
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <ul key={tab} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {menu[tab].map(([n, d]) => (
          <li
            key={n}
            className="group relative overflow-hidden rounded-3xl bg-white shadow-[0_14px_44px_-20px_rgba(60,35,10,.4)] ring-1 ring-ink/5 transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-20px_rgba(240,193,95,.75)] hover:ring-glow/70"
          >
            <div className="relative overflow-hidden">
              <Photo
                src={`/images/menu/${slug(n)}.jpg`}
                alt={n}
                className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-110 group-hover:brightness-105"
              />
              {/* light gold glow only, no dark shade */}
              <div className="pointer-events-none absolute inset-0 bg-glow/0 opacity-0 transition duration-500 group-hover:bg-glow/10 group-hover:opacity-100" />
            </div>
            <div className="p-5">
              <h3 className="h-display text-2xl transition-colors duration-300 group-hover:text-gold">
                {n}
              </h3>
              <p className="mt-1 text-sm text-mist">{d}</p>
              {/* gold line that grows on hover */}
              <span className="mt-4 block h-0.5 w-0 rounded-full bg-gradient-to-r from-glow to-gold transition-all duration-500 group-hover:w-full" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}