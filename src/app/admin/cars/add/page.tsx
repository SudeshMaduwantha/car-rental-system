import AddCarForm from "@/components/AddCarForm";

export default function AddCarPage() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Add New Car</h2>
        <p className="text-gray-500 text-sm mt-1">Fleet ekata nothu car ekak add karanna</p>
      </div>
      <AddCarForm />
    </div>
  );
}
