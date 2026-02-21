import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const cars = [
  {
    name: "Toyota Prius 2018",
    brand: "Toyota",
    pricePerDay: 8500,
    type: "Hybrid",
    transmission: "Auto",
    seats: 5,
    isAvailable: true,
  },
  {
    name: "Suzuki Wagon R",
    brand: "Suzuki",
    pricePerDay: 6000,
    type: "Hybrid",
    transmission: "Auto",
    seats: 4,
    isAvailable: true,
  },
  {
    name: "Toyota Axio",
    brand: "Toyota",
    pricePerDay: 9000,
    type: "Hybrid",
    transmission: "Auto",
    seats: 5,
    isAvailable: true,
  },
  {
    name: "Honda Vezel",
    brand: "Honda",
    pricePerDay: 10500,
    type: "Petrol",
    transmission: "Auto",
    seats: 5,
    isAvailable: true,
  },
  {
    name: "Mitsubishi Montero",
    brand: "Mitsubishi",
    pricePerDay: 25000,
    type: "Diesel",
    transmission: "Auto",
    seats: 7,
    isAvailable: true,
  },
  {
    name: "Nissan Leaf",
    brand: "Nissan",
    pricePerDay: 7500,
    type: "Electric",
    transmission: "Auto",
    seats: 5,
    isAvailable: true,
  },
];

async function main() {
  console.log("Seeding cars...");
  for (const car of cars) {
    await prisma.car.create({ data: car });
    console.log(`✓ Added: ${car.name}`);
  }
  console.log("\nDone! All cars added to MongoDB.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
