-- CreateTable
CREATE TABLE "promociones" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "horas" INTEGER NOT NULL,
    "precio_usd" DECIMAL(10,2) NOT NULL,
    "activa" BOOLEAN NOT NULL DEFAULT false,
    "desde" TIMESTAMP(3),
    "hasta" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "promociones_pkey" PRIMARY KEY ("id")
);

-- Same policy as the other public tables: only Prisma touches this table.
ALTER TABLE "public"."promociones" ENABLE ROW LEVEL SECURITY;
