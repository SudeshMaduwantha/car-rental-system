import { getAllCoupons, createCoupon, toggleCoupon, deleteCoupon } from "@/app/actions/couponActions";
import { revalidatePath } from "next/cache";

export default async function AdminCouponsPage() {
  const coupons = await getAllCoupons();

  async function handleCreate(formData: FormData) {
    "use server";
    await createCoupon(formData);
    revalidatePath("/admin/coupons");
  }

  async function handleToggle(id: string, current: boolean) {
    "use server";
    await toggleCoupon(id, !current);
    revalidatePath("/admin/coupons");
  }

  async function handleDelete(id: string) {
    "use server";
    await deleteCoupon(id);
    revalidatePath("/admin/coupons");
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-gray-900">🏷️ Coupon Management</h1>
        <p className="text-gray-500 mt-1">Create and manage discount coupon codes.</p>
      </div>

      {/* Create Coupon Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-black text-gray-900 mb-4">Create New Coupon</h2>
        <form action={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Code *</label>
            <input
              type="text"
              name="code"
              required
              placeholder="e.g. SUMMER20"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm font-bold uppercase text-gray-900 placeholder:text-gray-400 placeholder:normal-case placeholder:font-normal focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Discount % *</label>
            <input
              type="number"
              name="discountPercent"
              required
              min={1}
              max={100}
              placeholder="e.g. 20"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Max Uses</label>
            <input
              type="number"
              name="maxUses"
              min={1}
              defaultValue={100}
              placeholder="100"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Expires At</label>
            <input
              type="date"
              name="expiresAt"
              className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-700 transition"
            >
              + Create Coupon
            </button>
          </div>
        </form>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-black text-gray-900">All Coupons</h2>
          <span className="text-sm text-gray-500">{coupons.length} coupon{coupons.length !== 1 ? "s" : ""}</span>
        </div>

        {coupons.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <div className="text-4xl mb-3">🏷️</div>
            <p className="font-semibold">No coupons yet</p>
            <p className="text-sm mt-1">Create your first coupon using the form above.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wide">
                <tr>
                  <th className="px-5 py-3 text-left font-bold">Code</th>
                  <th className="px-5 py-3 text-left font-bold">Discount</th>
                  <th className="px-5 py-3 text-left font-bold">Used / Max</th>
                  <th className="px-5 py-3 text-left font-bold">Expires</th>
                  <th className="px-5 py-3 text-left font-bold">Status</th>
                  <th className="px-5 py-3 text-left font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {coupons.map((coupon) => {
                  const isExpired = coupon.expiresAt ? new Date(coupon.expiresAt) < new Date() : false;
                  const isExhausted = coupon.usedCount >= coupon.maxUses;
                  const effectivelyActive = coupon.isActive && !isExpired && !isExhausted;

                  return (
                    <tr key={coupon.id} className="hover:bg-gray-50/50 transition">
                      <td className="px-5 py-4 font-black text-gray-900 tracking-wide">
                        {coupon.code}
                      </td>
                      <td className="px-5 py-4">
                        <span className="bg-green-100 text-green-700 font-black px-2.5 py-1 rounded-lg text-xs">
                          {coupon.discountPercent}% OFF
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        <span className={isExhausted ? "text-red-600 font-bold" : ""}>
                          {coupon.usedCount}
                        </span>
                        <span className="text-gray-400"> / {coupon.maxUses}</span>
                      </td>
                      <td className="px-5 py-4 text-gray-500">
                        {coupon.expiresAt ? (
                          <span className={isExpired ? "text-red-500 font-semibold" : ""}>
                            {new Date(coupon.expiresAt).toLocaleDateString("en-GB")}
                            {isExpired && " (expired)"}
                          </span>
                        ) : (
                          <span className="text-gray-400">No expiry</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        {effectivelyActive ? (
                          <span className="bg-emerald-100 text-emerald-700 font-bold px-2.5 py-1 rounded-lg text-xs">Active</span>
                        ) : isExpired ? (
                          <span className="bg-red-100 text-red-600 font-bold px-2.5 py-1 rounded-lg text-xs">Expired</span>
                        ) : isExhausted ? (
                          <span className="bg-orange-100 text-orange-700 font-bold px-2.5 py-1 rounded-lg text-xs">Exhausted</span>
                        ) : (
                          <span className="bg-gray-100 text-gray-500 font-bold px-2.5 py-1 rounded-lg text-xs">Disabled</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          {/* Toggle active */}
                          <form action={handleToggle.bind(null, coupon.id, coupon.isActive)}>
                            <button
                              type="submit"
                              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                                coupon.isActive
                                  ? "bg-amber-100 text-amber-700 hover:bg-amber-200"
                                  : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                              }`}
                            >
                              {coupon.isActive ? "Disable" : "Enable"}
                            </button>
                          </form>
                          {/* Delete */}
                          <form action={handleDelete.bind(null, coupon.id)}>
                            <button
                              type="submit"
                              onClick={(e) => {
                                if (!confirm(`Delete coupon "${coupon.code}"?`)) e.preventDefault();
                              }}
                              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                            >
                              Delete
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
