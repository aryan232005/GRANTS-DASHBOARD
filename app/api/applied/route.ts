import { NextRequest, NextResponse } from "next/server";
import { prisma, hasDatabase } from "@/lib/db";
import { demoApplied } from "@/lib/grants-data";

export async function GET() {
  const applied = hasDatabase && prisma ? await prisma.appliedGrant.findMany({ include: { grant: true } }) : demoApplied;
  return NextResponse.json({ applied });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { grantId, status } = body;

  if (!grantId) {
    return NextResponse.json({ error: "grantId is required" }, { status: 400 });
  }

  if (hasDatabase && prisma) {
    const applied = await prisma.appliedGrant.create({
      data: { grantId, status: status ?? "drafting", notes: "" },
    });
    return NextResponse.json({ applied }, { status: 201 });
  }

  const applied = {
    id: `applied-${Date.now()}`,
    grantId,
    status: status ?? "drafting",
    notes: "",
    submittedAt: null,
    updatedAt: new Date().toISOString(),
  };
  demoApplied.push(applied);
  return NextResponse.json({ applied }, { status: 201 });
}
