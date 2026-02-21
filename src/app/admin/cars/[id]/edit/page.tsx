import { getCarById } from "@/app/actions/carActions";
import EditCarForm from "@/components/EditCarForm";
import { notFound } from "next/navigation";

export default async function EditCarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = await getCarById(id);
  if (!car) notFound();

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Edit Car</h2>
        <p className="text-gray-500 text-sm mt-1">Update details for {car.name}</p>
      </div>
      <EditCarForm car={car} />
    </div>
  );
}
