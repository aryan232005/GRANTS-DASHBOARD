import { demoGrants, demoApplied } from "@/lib/grants-data";
import { hasDatabase, prisma } from "@/lib/db";

const statusLabels: Record<string, string> = {
  drafting: "Drafting",
  submitted: "Submitted",
  in_review: "In review",
  awarded: "Awarded",
  rejected: "Rejected",
};

async function getApplied() {
  if (hasDatabase && prisma) {
    return prisma.appliedGrant.findMany({ include: { grant: true } });
  }
  return demoApplied.map((a) => ({ ...a, grant: demoGrants.find((g) => g.id === a.grantId) }));
}

export default async function AppliedPage() {
  const applied = await getApplied();

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-24">
      <section className="py-10 md:py-14">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">Your pipeline</span>
        </div>
        <h1 className="font-display italic text-4xl md:text-5xl">Applied grants</h1>
      </section>

      {applied.length === 0 ? (
        <div className="bg-surface border border-stroke rounded-3xl p-10 text-center">
          <p className="text-muted text-sm">
            Nothing tracked yet. Head to Global Grants and hit &ldquo;Track this grant&rdquo; to start your pipeline.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {applied.map((a: any) => (
            <div key={a.id} className="bg-surface border border-stroke rounded-3xl p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs px-3 py-1 rounded-full border border-stroke text-muted">
                  {statusLabels[a.status] ?? a.status}
                </span>
                {a.grant?.deadline && (
                  <span className="text-xs text-muted">
                    Due {new Date(a.grant.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                )}
              </div>
              <h3 className="font-display italic text-xl mb-1">{a.grant?.title ?? "Unknown grant"}</h3>
              <p className="text-sm text-muted mb-2">{a.grant?.organization}</p>
              {a.notes && <p className="text-sm text-muted">{a.notes}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
