import { SignIn } from "@clerk/nextjs";

export default function AdminSignInPage() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-black text-white mb-8">CarRent SL Admin</h1>
        <SignIn />
      </div>
    </div>
  );
}
