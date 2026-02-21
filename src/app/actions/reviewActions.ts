"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// =====================================
// CREATE REVIEW
// =====================================
export async function createReview(formData: FormData) {
  const carId     = formData.get("carId") as string;
  const authorName = formData.get("authorName") as string;
  const authorPhone = formData.get("authorPhone") as string;
  const rating    = parseInt(formData.get("rating") as string);
  const comment   = formData.get("comment") as string;

  if (!authorName || !authorPhone || !comment || rating < 1 || rating > 5) {
    throw new Error("All fields are required and rating must be 1–5.");
  }

  await prisma.review.create({
    data: { carId, authorName, authorPhone, rating, comment },
  });

  revalidatePath(`/cars/${carId}`);
}

// =====================================
// GET REVIEWS FOR A CAR
// =====================================
export async function getCarReviews(carId: string) {
  return prisma.review.findMany({
    where: { carId },
    orderBy: { createdAt: "desc" },
  });
}

// =====================================
// DELETE REVIEW (Admin)
// =====================================
export async function deleteReview(reviewId: string, carId: string) {
  await prisma.review.delete({ where: { id: reviewId } });
  revalidatePath(`/cars/${carId}`);
}
