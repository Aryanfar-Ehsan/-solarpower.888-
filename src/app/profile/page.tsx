"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

export default function Home() {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => setSelected(id);

  const images = [
    { id: "classic", url: "https://uploadkon.ir/uploads/f8af29_25classic.jpeg", label: "Classic" },
    { id: "tbc", url: "https://uploadkon.ir/uploads/80b929_25tbc.jpeg", label: "TBC" },
    { id: "lichking", url: "https://uploadkon.ir/uploads/f0d729_25lichking.jpeg", label: "Lich King" },
    { id: "kata", url: "https://uploadkon.ir/uploads/0eaf29_25kata.jpeg", label: "Cataclysm" },
    { id: "panda", url: "https://uploadkon.ir/uploads/9fa529_25panda.jpeg", label: "Pandaria" },
  ];

  return (
    <div className="min-h-screen w-full bg-[#252525] p-8">
      {/* Wrapper حرفه‌ای LTR برای سمت چپ */}
      <div className="flex flex-col items-start justify-start ltr">
        {/* عنوان */}
        <h1 className="text-4xl font-extrabold text-white mb-8 text-left">
          ClassicWoW soft-reserve utility
        </h1>

        {/* Grid اصلی */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full justify-start">
          {/* ستون تصاویر */}
          <div className="flex flex-wrap gap-4 justify-start">
            {images.map((img) => (
              <div
                key={img.id}
                onClick={() => handleSelect(img.id)}
                className={`cursor-pointer rounded-lg border-4 ${
                  selected === img.id ? "border-red-500" : "border-transparent"
                } w-[120px] h-[120px]`}
              >
                <img
                  src={img.url}
                  alt={img.label}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            ))}
          </div>

          {/* ستون Raids و Select */}
          <div className="flex flex-col items-start justify-start">
            <span className="text-white text-lg mb-2">Raids</span>
            <select
              defaultValue="Pick a color"
              className="px-6 py-3 rounded-lg bg-gray-800 text-white border border-gray-600 w-[300px] h-[48px]"
            >
              <option disabled>Pick a color</option>
              <option>Crimson</option>
              <option>Amber</option>
              <option>Velvet</option>
            </select>

            <button
              disabled={!selected}
              onClick={() => signIn("discord", { callbackUrl: "/leader-info" })}
              className={`mt-4 px-6 py-3 rounded-lg text-white ${
                selected ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
