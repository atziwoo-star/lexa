import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createAdminClient } from "@/lib/supabase/admin";

// CEFR levels; null means the student has no level assigned yet.
const levelSchema = z.object({
  nivel: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]).nullable(),
});

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await getCurrentUser();
  if (!admin || admin.rol !== "ADMIN") {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  const { id } = await params;

  if (id === admin.id) {
    return NextResponse.json(
      { error: "You can't delete your own account" },
      { status: 409 },
    );
  }

  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const supabaseAdmin = createAdminClient();
  const { error } = await supabaseAdmin.auth.admin.deleteUser(id);
  if (error && !error.message?.toLowerCase().includes("not found")) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Cascades to teacher, availability slots, bookings, hour packages, payments.
  await prisma.user.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await getCurrentUser();
  if (!admin || admin.rol !== "ADMIN") {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  const { id } = await params;
  const parsed = levelSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid level" }, { status: 400 });
  }

  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  if (target.rol !== "ALUMNO") {
    return NextResponse.json(
      { error: "Levels apply to students only" },
      { status: 409 },
    );
  }

  await prisma.user.update({
    where: { id },
    data: { nivel: parsed.data.nivel },
  });

  return NextResponse.json({ ok: true });
}
