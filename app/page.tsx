import StatsBar from "@/components/StatsBar";
import GeminiAssistant from "@/components/GeminiAssistant";
import HeroBackdrop from "@/components/HeroBackdrop";
import ThesisParallax from "@/components/ThesisParallax";
import { demoGrants, demoApplied } from "@/lib/grants-data";
import { hasDatabase, prisma } from "@/lib/db";
import Link from "next/link";

async function getData() {
  if (hasDatabase && prisma) {
    const [grants, applied] = await Promise.all([
      prisma.grant.findMany({ orderBy: { deadline: "asc" }, take: 4 }),
      prisma.appliedGrant.findMany({ include: { grant: true } }),
    ]);
    return { grants, applied };
  }
  return {
    grants: demoGrants.slice(0, 4),
    applied: demoApplied.map((a) => ({ ...a, grant: demoGrants.find((g) => g.id === a.grantId) })),
  };
}

export default async function Home() {
  const { grants, applied } = await getData();
  const totalTracked = applied.length;
  const submitted = applied.filter((a: any) => a.status !== "drafting").length;
  const totalPotential = applied.reduce((sum: number, a: any) => sum + (a.grant?.amount ?? 0), 0);
  const hasGrants = grants.length > 0;

  return (
    <div className="-mt-24">
      {/* Section 1: Hero */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-bg">
        <HeroBackdrop />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/10 to-bg pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 -mt-6">
          <div className="text-xs text-[#C9A05C] uppercase tracking-[0.35em] mb-6">
            Grants Dashboard · Global Grant Intelligence
          </div>
          <h1 className="font-display italic text-white text-[40px] md:text-7xl lg:text-[96px] leading-[0.95] tracking-tight text-glow max-w-4xl">
            Every grant on earth, <span className="accent-gradient-text">tracked for you</span>.
          </h1>
          <p className="text-white/60 text-sm md:text-base mt-5 md:mt-7 max-w-lg">
            Grants Dashboard scans grant programs worldwide and uses Gemini to match, summarize, and help
            you apply — so your team never misses a deadline.
          </p>
          <div className="inline-flex flex-wrap justify-center gap-4 mt-8 md:mt-10">
            <Link
              href="/grants"
              className="rounded-full text-sm px-7 py-3.5 bg-white text-black font-medium tracking-wide hover:bg-white/90 transition-all duration-300 button-glow"
            >
              Browse global grants
            </Link>
            <Link
              href="/applied"
              className="rounded-full text-sm px-7 py-3.5 border border-white/20 text-white liquid-glass hover:border-white/40 transition-colors"
            >
              View pipeline
            </Link>
          </div>
        </div>

        <div className="hidden md:flex absolute bottom-8 left-8 items-center gap-3 z-10">
          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A05C] animate-pulse" />
          </div>
          <div className="text-white/50 text-xs leading-tight">
            Live
            <br />
            scanning worldwide
          </div>
        </div>
      </section>

      {/* Section 2: Thesis / parallax */}
      <ThesisParallax />

      {/* Everything below: same platform, same data, restyled to match */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-24 pt-20">
        <section className="mb-16">
          <StatsBar
            stats={[
              { label: "Grants tracked", value: String(totalTracked) },
              { label: "Applications submitted", value: String(submitted) },
              { label: "Potential funding", value: `$${Math.round(totalPotential / 1000)}k` },
            ]}
          />
        </section>

        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-px bg-stroke" />
                <span className="text-xs text-muted uppercase tracking-[0.3em]">Closing soon</span>
              </div>
              <h2 className="font-display italic text-3xl md:text-4xl">Grants worth a look</h2>
            </div>
            <Link href="/grants" className="hidden md:inline-flex text-sm text-muted hover:text-text-primary items-center gap-1">
              View all grants <span>↗</span>
            </Link>
          </div>

          {hasGrants ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {grants.map((g: any) => (
                <div key={g.id} className="bg-surface border border-stroke rounded-3xl p-6">
                  <div className="text-xs text-muted uppercase tracking-[0.15em] mb-1">{g.organization}</div>
                  <h3 className="font-display italic text-xl mb-2">{g.title}</h3>
                  <p className="text-sm text-muted line-clamp-2 mb-4">{g.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-display italic text-lg">
                      {new Intl.NumberFormat("en-US", { style: "currency", currency: g.currency, maximumFractionDigits: 0 }).format(g.amount)}
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full border border-stroke text-muted">{g.country}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-surface border border-stroke rounded-3xl p-10 text-center">
              <p className="text-muted text-sm mb-4">
                No grants added yet. Connect Postgres and add real grants, or POST to{" "}
                <code className="text-text-primary">/api/grants</code> to get started.
              </p>
              <Link href="/grants" className="text-sm underline">
                Go to Global Grants
              </Link>
            </div>
          )}
        </section>

        <GeminiAssistant />
      </div>
    </div>
  );
}
