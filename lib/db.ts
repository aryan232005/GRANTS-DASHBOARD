/**
 * Database access point.
 *
 * For the demo deployment, Grants Dashboard runs entirely in "demo mode":
 * no Postgres/Prisma connection required. `hasDatabase` is false and
 * `prisma` is null, so every route falls back to the in-memory data in
 * lib/grants-data.ts. This keeps the app deployable on Vercel with zero
 * infra setup.
 *
 * To wire up a real database later:
 *   1. Add a Prisma schema (prisma/schema.prisma) with Grant/AppliedGrant/User models
 *   2. `npm install @prisma/client && npm install -D prisma`
 *   3. Set DATABASE_URL in Vercel env vars
 *   4. Replace the body of this file with a real PrismaClient singleton
 */

export const hasDatabase = Boolean(process.env.DATABASE_URL);

export const prisma: any = null;
