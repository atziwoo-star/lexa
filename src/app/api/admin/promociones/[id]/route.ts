import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Any subset of fields can be changed. Dates are ISO strings; null clears them.
const editSchema = z.object({
  nombre: z.string().trim().min(1).max(80).optional(),
  horas: z.number().int().positive().max(100).optional(),
  precioUsd: z.number().positive().max(10000).optional(),
  activa: z.boolean().optional(),
  desde: z.string().datetime().nullable().optional(),
  hasta: z.string().datetime().nullable().optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await getCurrentUser();
  if (!admin || admin.rol !== "ADMIN") {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  const { id } = await params;
  const parsed = editSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid promotion" }, { status: 400 });
  }
  const v = parsed.data;

  const existing = await prisma.promocion.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Promotion not found" }, { status: 404 });
  }

  const desde = v.desde !== undefined ? (v.desde ? new Date(v.desde) : null) : existing.desde;
  const hasta = v.hasta !== undefined ? (v.hasta ? new Date(v.hasta) : null) : existing.hasta;
  if (desde && hasta && desde > hasta) {
    return NextResponse.json(
      { error: "End date must be after the start date" },
      { status: 400 },
    );
  }

  // Changing the price only affects purchases made from now on: past
  // purchases keep the hours and amount they were charged with.
  await prisma.promocion.update({
    where: { id },
    data: {
      ...(v.nombre !== undefined && { nombre: v.nombre }),
      ...(v.horas !== undefined && { horas: v.horas }),
      ...(v.precioUsd !== undefined && { precioUsd: v.precioUsd }),
      ...(v.activa !== undefined && { activa: v.activa }),
      desde,
      hasta,
    },
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const admin = await getCurrentUser();
  if (!admin || admin.rol !== "ADMIN") {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  const { id } = await params;
  // Purchases keep their own record of hours and price, so deleting an
  // offer never changes past payments.
  await prisma.promocion.deleteMany({ where: { id } });

  return NextResponse.json({ ok: true });
}
