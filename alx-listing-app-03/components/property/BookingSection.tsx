import React, { useState, useMemo } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const inD = new Date(checkIn);
    const outD = new Date(checkOut);
    const diff = outD.getTime() - inD.getTime();
    if (diff <= 0) return 0;
    return Math.round(diff / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  return (
    <div className="bg-white p-6 shadow rounded-lg border">
      <div className="flex justify-between items-baseline">
        <div className="text-xl font-semibold">${price}</div>
        <div className="text-sm text-gray-600">/ night</div>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <label className="block text-sm">Check-in</label>
          <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full border p-2 rounded mt-1" />
        </div>
        <div>
          <label className="block text-sm">Check-out</label>
          <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full border p-2 rounded mt-1" />
        </div>
      </div>

      <div className="mt-4 border-t pt-3 text-sm">
        <div className="flex justify-between">
          <div>{nights} night{nights !== 1 && "s"}</div>
          <div>${nights * price}</div>
        </div>
        <div className="flex justify-between font-semibold mt-2">
          <div>Total</div>
          <div>${nights * price}</div>
        </div>
      </div>

      <button disabled={nights === 0} className="w-full mt-5 py-2 rounded bg-green-600 text-white disabled:opacity-50">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;
