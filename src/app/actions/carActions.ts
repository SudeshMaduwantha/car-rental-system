"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// =====================================
// CREATE CAR (Admin form eken use karanna)
// =====================================
export async function createCar(formData: FormData) {
  const name = formData.get("name") as string;
  const brand = formData.get("brand") as string;
  const pricePerDay = parseInt(formData.get("pricePerDay") as string);
  const type = formData.get("type") as string;
  const transmission = formData.get("transmission") as string;
  const seats = parseInt(formData.get("seats") as string);
  const image = (formData.get("image") as string) || null;
  const imagesRaw = formData.get("images") as string;
  const images: string[] = imagesRaw ? JSON.parse(imagesRaw) : (image ? [image] : []);
  const category = (formData.get("category") as string) || null;
  const mileageLimitPerDay = formData.get("mileageLimitPerDay") ? parseInt(formData.get("mileageLimitPerDay") as string) : null;
  const extraChargePerKm = formData.get("extraChargePerKm") ? parseInt(formData.get("extraChargePerKm") as string) : null;
  const weekendSurchargePercent = formData.get("weekendSurchargePercent") ? parseInt(formData.get("weekendSurchargePercent") as string) : 0;
  const featuresRaw = formData.get("features") as string;
  const features: string[] = featuresRaw ? JSON.parse(featuresRaw) : [];

  await prisma.car.create({
    data: {
      name, brand, pricePerDay, type, transmission, seats,
      image: images[0] ?? image ?? null, images, category,
      mileageLimitPerDay, extraChargePerKm, features, weekendSurchargePercent,
    },
  });

  revalidatePath("/");
}

// =====================================
// GET ALL CARS (Home page ekata) — with optional filters
// =====================================
export interface CarFilters {
  brand?: string;
  type?: string;
  category?: string;
  from?: string;
  to?: string;
}

export async function getAllCars(filters?: CarFilters) {
  // Build date overlap exclusion
  let excludedCarIds: string[] = [];

  if (filters?.from && filters?.to) {
    const fromDate = new Date(filters.from);
    const toDate = new Date(filters.to);

    const overlappingBookings = await prisma.booking.findMany({
      where: {
        status: { not: "cancelled" },
        startDate: { lte: toDate },
        endDate: { gte: fromDate },
      },
      select: { carId: true },
    });

    excludedCarIds = overlappingBookings.map((b) => b.carId);
  }

  const cars = await prisma.car.findMany({
    where: {
      ...(filters?.brand
        ? { OR: [
            { brand: { contains: filters.brand, mode: "insensitive" } },
            { name:  { contains: filters.brand, mode: "insensitive" } },
          ]}
        : {}),
      ...(filters?.type ? { type: filters.type } : {}),
      ...(filters?.category ? { category: filters.category } : {}),
      ...(excludedCarIds.length > 0 ? { id: { notIn: excludedCarIds } } : {}),
    },
    orderBy: { createdAt: "desc" },
  });
  return cars;
}

// =====================================
// GET SINGLE CAR (Detail page ekata)
// =====================================
export async function getCarById(id: string) {
  const car = await prisma.car.findUnique({
    where: { id },
  });
  return car;
}

// =====================================
// UPDATE CAR (Admin edit)
// =====================================
export async function updateCar(id: string, formData: FormData) {
  const name = formData.get("name") as string;
  const brand = formData.get("brand") as string;
  const pricePerDay = parseInt(formData.get("pricePerDay") as string);
  const type = formData.get("type") as string;
  const transmission = formData.get("transmission") as string;
  const seats = parseInt(formData.get("seats") as string);
  const image = (formData.get("image") as string) || null;
  const imagesRaw = formData.get("images") as string;
  const images: string[] = imagesRaw ? JSON.parse(imagesRaw) : (image ? [image] : []);
  const category = (formData.get("category") as string) || null;
  const mileageLimitPerDay = formData.get("mileageLimitPerDay") ? parseInt(formData.get("mileageLimitPerDay") as string) : null;
  const extraChargePerKm = formData.get("extraChargePerKm") ? parseInt(formData.get("extraChargePerKm") as string) : null;
  const weekendSurchargePercent = formData.get("weekendSurchargePercent") ? parseInt(formData.get("weekendSurchargePercent") as string) : 0;
  const featuresRaw = formData.get("features") as string;
  const features: string[] = featuresRaw ? JSON.parse(featuresRaw) : [];

  await prisma.car.update({
    where: { id },
    data: { name, brand, pricePerDay, type, transmission, seats, image: images[0] ?? image ?? null, images, category, mileageLimitPerDay, extraChargePerKm, features, weekendSurchargePercent },
  });

  revalidatePath("/");
  revalidatePath("/admin/cars");
}

// =====================================
// DELETE CAR (Admin use)
// =====================================
export async function deleteCar(id: string) {
  await prisma.car.delete({
    where: { id },
  });
  revalidatePath("/");
  revalidatePath("/admin/cars");
}
