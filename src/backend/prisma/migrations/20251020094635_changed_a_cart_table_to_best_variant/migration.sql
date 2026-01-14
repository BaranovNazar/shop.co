/*
  Warnings:

  - You are about to drop the column `color` on the `Cart` table. All the data in the column will be lost.
  - You are about to drop the column `size` on the `Cart` table. All the data in the column will be lost.
  - You are about to drop the column `total_price` on the `Cart` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Cart" DROP COLUMN "color",
DROP COLUMN "size",
DROP COLUMN "total_price";
