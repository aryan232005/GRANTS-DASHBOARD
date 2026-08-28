import { NextRequest, NextResponse } from "next/server";
import { prisma, hasDatabase } from "@/lib/db";
import { demoGrants } from "@/lib/grants-data";

export async function GET() {
  const grants = hasDatabase && prisma ? await prisma.grant.findMany() : demoGrants;
  return NextResponse.json({ grants });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (hasDatabase && prisma) {
    const grant = await prisma.grant.create({ data: body });
    return NextResponse.json({ grant }, { status: 201 });
  }

  // Demo mode: append in-memory only (resets on redeploy/restart).
  const grant = { id: `demo-${Date.now()}`, ...body };
  demoGrants.push(grant);
  return NextResponse.json({ grant }, { status: 201 });
}
