type Grant = {
  id: string;
  title: string;
  organization: string;
  country: string;
  category: string;
  amount: number;
  currency: string;
  deadline: string;
  description: string;
  tags: string[];
};

export default function GrantCard({
  grant,
  onApply,
}: {
  grant: Grant;
  onApply: (grantId: string) => void;
}) {
  const deadline = grant.deadline ? new Date(grant.deadline) : null;
  const deadlineLabel =
    deadline && !isNaN(deadline.getTime())
      ? deadline.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      : "Rolling";

  const amountLabel =
    grant.amount > 0
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: grant.currency || "USD",
          maximumFractionDigits: 0,
        }).format(grant.amount)
      : "Amount varies";

  return (
    <div className="bg-surface border border-stroke rounded-3xl p-6 flex flex-col h-full">
      <div className="text-xs text-muted uppercase tracking-[0.15em] mb-1">{grant.organization}</div>
      <h3 className="font-display italic text-xl mb-2">{grant.title}</h3>
      <p className="text-sm text-muted line-clamp-3 mb-4 flex-1">{grant.description}</p>

      {grant.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {grant.tags.slice(0, 3).map((t) => (
            <span key={t} className="text-[11px] px-2.5 py-1 rounded-full border border-stroke text-muted">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mb-4">
        <span className="font-display italic text-lg">{amountLabel}</span>
        <span className="text-xs px-3 py-1 rounded-full border border-stroke text-muted">{grant.country}</span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted">Deadline: {deadlineLabel}</span>
        <button
          onClick={() => onApply(grant.id)}
          className="text-xs rounded-full px-4 py-2 bg-text-primary text-bg font-medium hover:bg-white/90 transition-colors"
        >
          Track this grant
        </button>
      </div>
    </div>
  );
}
