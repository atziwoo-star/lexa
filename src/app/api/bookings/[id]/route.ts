import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { trackEvent } from "@/lib/analytics";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { id } = await params;

  const booking = await prisma.booking.findUnique({ where: { id } });

  if (!booking || booking.userId !== user.id) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }
  if (booking.estado !== "CONFIRMADA") {
    return NextResponse.json(
      { error: "This booking is already cancelled" },
      { status: 409 },
    );
  }

  // Free cancellation up to 24h before class; after that the hour is still consumed.
  const refunded = new Date() < booking.fechaLimiteCancelacion;

  // The status check happens inside the write, so two concurrent cancels
  // can't both succeed and give back the hour twice.
  const cancelled = await prisma.$transaction(async (tx) => {
    const { count } = await tx.booking.updateMany({
      where: { id, estado: "CONFIRMADA" },
      data: { estado: "CANCELADA" },
    });
    if (count === 0) return false;

    if (refunded) {
      await tx.hourPackage.update({
        where: { id: booking.hourPackageId },
        data: { horasConsumidas: { decrement: booking.horasConsumidas } },
      });
    }
    return true;
  });

  if (!cancelled) {
    return NextResponse.json(
      { error: "This booking is already cancelled" },
      { status: 409 },
    );
  }

  await trackEvent("booking_cancelled", {
    userId: user.id,
    rol: user.rol,
    props: { refunded },
  });

  return NextResponse.json({ refunded });
}
