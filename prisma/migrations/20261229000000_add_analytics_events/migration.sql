-- CreateTable
CREATE TABLE "analytics_events" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "rol" "Rol",
    "user_id" TEXT,
    "propiedades" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "analytics_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "analytics_events_nombre_created_at_idx" ON "analytics_events"("nombre", "created_at");

-- CreateIndex
CREATE INDEX "analytics_events_created_at_idx" ON "analytics_events"("created_at");

-- Same policy as the other public tables: only Prisma (postgres role) touches
-- this table; the anon key gets no access through the REST API.
ALTER TABLE "public"."analytics_events" ENABLE ROW LEVEL SECURITY;
