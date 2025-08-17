import React, { useState } from "react";
import { Review } from "@/interfaces";

const PER_PAGE = 3;

const ReviewSection: React.FC<{ reviews: Review[] }> = ({ reviews }) => {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(reviews.length / PER_PAGE);
  const slice = reviews.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="mt-8">
      <h3 className="text-2xl font-semibold mb-4">Reviews</h3>
      {slice.map((r, i) => (
        <div key={i} className="border-b pb-4 mb-4 flex gap-4">
          <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover" />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold">{r.name}</p>
              <div className="text-yellow-500">{r.rating} ⭐</div>
            </div>
            <p className="text-sm text-gray-700">{r.comment}</p>
          </div>
        </div>
      ))}
      {totalPages > 1 && (
        <div className="flex gap-2 items-center">
          <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="px-3 py-1 border rounded disabled:opacity-50">
            Previous
          </button>
          <div>
            Page {page} of {totalPages}
          </div>
          <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} className="px-3 py-1 border rounded disabled:opacity-50">
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
