import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import hero from "@/assets/holiday-hero.webp.asset.json";

const OFFER_URL = "https://linkthem.net/?offer_id=1533&aff_id=4035";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "$750 Venmo Holiday Reward" },
      { name: "description", content: "Eligibility, 20 qualifying deals and claim verification required." },
      { property: "og:title", content: "$750 Venmo Holiday Reward" },
      { property: "og:description", content: "Eligibility, 20 qualifying deals and claim verification required." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  { icon: "✉️", title: "Enter your email address", sub: "For notifications and rewards" },
  { icon: "✓", title: "Complete 20 qualifying deals", sub: "Across five required levels" },
  { icon: "💰", title: "Submit your reward claim", sub: "Verification and eligibility required" },
];

function Index(): React.JSX.Element {
  const [offerUrl, setOfferUrl] = useState(OFFER_URL);
  useEffect(() => {
    const source = new URLSearchParams(window.location.search).get("source");
    const url = new URL(OFFER_URL);
    if (source) url.searchParams.set("s1", source);
    setOfferUrl(url.toString());
  }, []);
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 pt-3 pb-[clamp(0px,7vh,calc(50dvh_-_17.5rem))]">
      <div className="flex w-full max-w-[22rem] flex-col items-center">
        <a href={offerUrl} className="block w-[72%] overflow-hidden rounded-2xl shadow-lg">
          <img src={hero.url} alt="Venmo holiday reward" className="w-full" />
        </a>
        <h1 className="mt-4 text-center text-[1.55rem] leading-tight font-bold tracking-tight text-foreground">
          $750 Venmo Holiday Reward
        </h1>
        <p className="mt-1.5 text-center text-[0.9rem] leading-snug text-muted-foreground">
          Eligible U.S. residents only. Complete 20 qualifying sponsored deals across five levels within 60 days of your first completed deal, subject to applicable extensions. Some deals require purchases or paid subscriptions. Registration alone does not qualify. Terms apply.
        </p>
        <div className="mt-4 flex items-center gap-2.5 text-[0.65rem] font-semibold tracking-[0.28em] text-foreground">
          <span className="size-2 rounded-full bg-foreground" />
          HOW IT WORKS
        </div>
        <ul className="mt-3 w-full space-y-2">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-base">
                {s.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.85rem] font-semibold text-foreground">{s.title}</p>
                <p className="text-xs text-muted-foreground">{s.sub}</p>
              </div>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border text-[0.7rem] font-semibold">
                {i + 1}
              </span>
            </li>
          ))}
        </ul>
        <a
          href={offerUrl}
          className="mt-3.5 flex w-full items-center justify-center rounded-full bg-primary py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Start Now →
        </a>
      </div>
    </main>
  );
}
