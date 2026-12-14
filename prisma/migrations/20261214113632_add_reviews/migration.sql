-- CreateEnum
CREATE TYPE "ReviewSource" AS ENUM ('WEBSITE_TESTIMONIAL', 'GOOGLE', 'OTHER');

-- CreateEnum
CREATE TYPE "ReviewStatus" AS ENUM ('PUBLISHED', 'HIDDEN');

-- CreateTable
CREATE TABLE "reviews" (
    "id" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "rating" INTEGER NOT NULL DEFAULT 5,
    "reviewDate" TIMESTAMP(3) NOT NULL,
    "source" "ReviewSource" NOT NULL DEFAULT 'WEBSITE_TESTIMONIAL',
    "status" "ReviewStatus" NOT NULL DEFAULT 'PUBLISHED',
    "showOnHomepage" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_ReviewMaterials" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ReviewMaterials_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "reviews_status_idx" ON "reviews"("status");

-- CreateIndex
CREATE INDEX "_ReviewMaterials_B_index" ON "_ReviewMaterials"("B");

-- AddForeignKey
ALTER TABLE "_ReviewMaterials" ADD CONSTRAINT "_ReviewMaterials_A_fkey" FOREIGN KEY ("A") REFERENCES "materials"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ReviewMaterials" ADD CONSTRAINT "_ReviewMaterials_B_fkey" FOREIGN KEY ("B") REFERENCES "reviews"("id") ON DELETE CASCADE ON UPDATE CASCADE;
