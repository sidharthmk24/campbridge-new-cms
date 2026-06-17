"use client";

import { useState } from "react";

export function StarRatingPicker() {
  const [hovered, setHovered] = useState(0);
  const [selected, setSelected] = useState(5);

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-600">
        Star Rating <span className="text-red-500">*</span>
      </label>

      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= (hovered || selected);
          return (
            <button
              key={star}
              type="button"
              onClick={() => setSelected(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
              className="p-0.5 transition-transform hover:scale-110 active:scale-95 bg-transparent border-none cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                width={28}
                height={28}
                xmlns="http://www.w3.org/2000/svg"
                className="transition-all duration-150"
              >
                <path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill={filled ? "#F97316" : "none"}
                  stroke={filled ? "#F97316" : "#CBD5E1"}
                  strokeWidth={1.5}
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          );
        })}

        <span className="ml-2 text-sm font-semibold text-slate-500">
          {selected} / 5
        </span>
      </div>

      {/* Hidden input carries the value into the server action FormData */}
      <input type="hidden" name="rating" value={selected} readOnly />
    </div>
  );
}
