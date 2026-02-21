"use client";

import { useState } from "react";
import { createReview } from "@/app/actions/reviewActions";
import { useRouter } from "next/navigation";

export default function ReviewForm({ carId }: { carId: string }) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError("");
    try {
      await createReview(formData);
      setDone(true);
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to submit review.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
        <p className="text-2xl mb-2">⭐</p>
        <p className="font-black text-green-800">Thank you for your review!</p>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4">
      <h3 className="text-lg font-black text-gray-900">Leave a Review</h3>

      <input type="hidden" name="carId" value={carId} />
      <input type="hidden" name="rating" value={rating} />

      {/* Star rating */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-2">Rating *</label>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(star)}
              className="text-3xl leading-none transition-transform hover:scale-110 active:scale-95"
            >
              <span className={(hover || rating) >= star ? "text-yellow-400" : "text-gray-200"}>★</span>
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-1">{["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}</p>
      </div>

      {/* Name */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Your Name *</label>
        <input name="authorName" required placeholder="Kamal Perera"
          className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number *</label>
        <input name="authorPhone" required type="tel" placeholder="07X XXX XXXX"
          className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
      </div>

      {/* Comment */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Comment *</label>
        <textarea name="comment" required rows={3} placeholder="Share your experience..."
          className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm font-semibold">{error}</div>
      )}

      <button type="submit" disabled={loading}
        className="w-full bg-gray-900 text-white py-3 rounded-xl font-black hover:bg-blue-600 transition disabled:opacity-50">
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}
