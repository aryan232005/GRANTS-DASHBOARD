import { NextResponse } from "next/server";

/**
 * Placeholder for live external grant sources (e.g. Grants.gov, EU Funding
 * Portal APIs). Returns an empty list for now so the app runs standalone
 * without extra API keys - the "Rank best fit with Gemini" button on
 * /grants still surfaces live results via Gemini's built-in Google Search
 * grounding (see lib/gemini.ts), independent of this route.
 *
 * To wire up a real feed: fetch from the external API here and map its
 * shape onto the Grant type in lib/grants-data.ts.
 */
export async function GET() {
  return NextResponse.json({ grants: [] });
}
