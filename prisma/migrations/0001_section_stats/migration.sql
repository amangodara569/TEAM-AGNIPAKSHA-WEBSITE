-- CreateTable
CREATE TABLE "SectionStat" (
    "id" TEXT NOT NULL,
    "day" DATE NOT NULL,
    "route" TEXT NOT NULL,
    "section" TEXT NOT NULL,
    "views" INTEGER NOT NULL DEFAULT 0,
    "totalDwellMs" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "SectionStat_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SectionStat_day_route_section_key" ON "SectionStat"("day", "route", "section");

-- CreateIndex
CREATE INDEX "SectionStat_day_idx" ON "SectionStat"("day");
