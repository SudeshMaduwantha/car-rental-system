import { prisma } from "@/lib/prisma";
import { deleteCar } from "@/app/actions/carActions";
import Link from "next/link";
import CarImage from "@/components/CarImage";

export default async function AdminCarsPage() {
  const cars = await prisma.car.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Cars</h2>
          <p className="text-gray-500 text-sm mt-1">{cars.length} cars in fleet</p>
        </div>
        <Link href="/admin/cars/add">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
            + Add New Car
          </button>
        </Link>
      </div>

      {cars.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
          <p className="text-gray-400 text-lg font-semibold">No cars yet.</p>
          <Link href="/admin/cars/add">
            <button className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
              Add First Car
            </button>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left text-xs text-gray-400 font-bold uppercase">
                <th className="px-6 py-4">Car</th>
                <th className="px-6 py-4">Brand</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price/Day</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {cars.map((car) => (
                <tr key={car.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-10 rounded-lg overflow-hidden bg-blue-100 shrink-0">
                        <div className="absolute inset-0 flex items-center justify-center text-blue-400 text-lg">🚗</div>
                        <CarImage src={car.image} name={car.name} className="object-cover w-full h-full" />
                      </div>
                      <span className="font-bold text-gray-900">{car.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{car.brand}</td>
                  <td className="px-6 py-4 text-gray-600">{car.type}</td>
                  <td className="px-6 py-4">
                    {car.category ? (
                      <span className="bg-purple-50 text-purple-700 text-xs font-bold px-2.5 py-1 rounded-full border border-purple-100">{car.category}</span>
                    ) : (
                      <span className="text-gray-300 text-xs">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 font-bold text-blue-600">Rs. {car.pricePerDay.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      car.isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                    }`}>
                      {car.isAvailable ? "Available" : "Rented"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link href={`/cars/${car.id}`}>
                        <button className="px-3 py-1.5 text-xs font-bold border border-gray-300 rounded-lg hover:bg-gray-50 transition">View</button>
                      </Link>
                      <Link href={`/admin/cars/${car.id}/edit`}>
                        <button className="px-3 py-1.5 text-xs font-bold bg-blue-50 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-100 transition">Edit</button>
                      </Link>
                      <form action={async () => { "use server"; await deleteCar(car.id); }}>
                        <button type="submit" className="px-3 py-1.5 text-xs font-bold bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}
    </div>
  );
}
