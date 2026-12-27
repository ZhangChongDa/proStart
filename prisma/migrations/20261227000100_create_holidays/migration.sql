-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "CalendarType" AS ENUM ('NATIONAL_HOLIDAY', 'OBSERVANCE', 'SEASON');

-- CreateTable
CREATE TABLE "holiday_snapshots" (
    "id" SERIAL NOT NULL,
    "schema_version" INTEGER NOT NULL,
    "country_code" CHAR(2) NOT NULL,
    "country_name" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "source" JSONB NOT NULL,
    "coverage" JSONB NOT NULL,

    CONSTRAINT "holiday_snapshots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "holidays" (
    "id" SERIAL NOT NULL,
    "snapshot_id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "calendar_type" "CalendarType" NOT NULL,

    CONSTRAINT "holidays_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "holiday_snapshots_country_code_year_key" ON "holiday_snapshots"("country_code", "year");

-- CreateIndex
CREATE UNIQUE INDEX "holidays_snapshot_id_date_name_key" ON "holidays"("snapshot_id", "date", "name");

-- AddForeignKey
ALTER TABLE "holidays" ADD CONSTRAINT "holidays_snapshot_id_fkey" FOREIGN KEY ("snapshot_id") REFERENCES "holiday_snapshots"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
