export type Grant = {
  id: string;
  title: string;
  organization: string;
  country: string;
  category: string;
  amount: number;
  currency: string;
  deadline: string; // ISO date
  description: string;
  sourceUrl: string;
  tags: string[];
};

export type AppliedGrant = {
  id: string;
  grantId: string;
  status: "drafting" | "submitted" | "in_review" | "awarded" | "rejected";
  notes: string;
  submittedAt: string | null;
  updatedAt: string;
};

/**
 * In-memory fallback stores, used automatically only when DATABASE_URL is
 * not configured. Intentionally empty - Grants Dashboard ships with no sample/mock
 * grants. Add real grants either by:
 *   1. Connecting Postgres (set DATABASE_URL, run `npx prisma migrate dev`),
 *      then POST to /api/grants, or
 *   2. Pushing objects into `demoGrants` below if you want to test locally
 *      without a database.
 *
 * Note: this in-memory store resets on every server restart/redeploy - it's
 * meant for local trial only, never for real production data.
 */
export const demoGrants: Grant[] = [
  {
    id: "demo-1",
    title: "AI for Global Good Innovation Fund",
    organization: "UNDP",
    country: "Global",
    category: "Artificial Intelligence",
    amount: 75000,
    currency: "USD",
    deadline: "2026-11-15",
    description:
      "Non-dilutive funding for early-stage teams applying AI to healthcare, education, or climate resilience in underserved regions.",
    sourceUrl: "https://www.undp.org",
    tags: ["AI", "Non-dilutive", "Global"],
  },
  {
    id: "demo-2",
    title: "Horizon Europe SME Innovation Grant",
    organization: "European Commission",
    country: "European Union",
    category: "Deep Tech",
    amount: 150000,
    currency: "EUR",
    deadline: "2026-10-30",
    description:
      "Funding for EU-based SMEs building breakthrough deep-tech products with commercial and societal impact.",
    sourceUrl: "https://ec.europa.eu",
    tags: ["Deep Tech", "SME", "EU"],
  },
  {
    id: "demo-3",
    title: "NSF SBIR Phase I",
    organization: "National Science Foundation",
    country: "United States",
    category: "R&D",
    amount: 305000,
    currency: "USD",
    deadline: "2026-12-01",
    description:
      "Seed funding for U.S. startups translating research into commercially viable technology products.",
    sourceUrl: "https://seedfund.nsf.gov",
    tags: ["SBIR", "R&D", "USA"],
  },
  {
    id: "demo-4",
    title: "Google.org Impact Challenge",
    organization: "Google.org",
    country: "Global",
    category: "Social Impact",
    amount: 50000,
    currency: "USD",
    deadline: "2026-09-20",
    description:
      "Grants for nonprofits and startups using technology to address community and social impact challenges.",
    sourceUrl: "https://www.google.org",
    tags: ["Social Impact", "Nonprofit"],
  },
];

export const demoApplied: AppliedGrant[] = [
  {
    id: "applied-1",
    grantId: "demo-1",
    status: "drafting",
    notes: "Drafting the technical narrative section.",
    submittedAt: null,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "applied-2",
    grantId: "demo-3",
    status: "submitted",
    notes: "Submitted, awaiting review committee decision.",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
  },
];
