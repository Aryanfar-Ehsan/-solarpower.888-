"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import "./raid.css";

export default function RaidPage() {
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#252525] p-4">
      <div className="raid-box">
        <h1 className="text-white text-2xl mb-4 text-center">
          Welcome to Raid
        </h1>
        <p className="text-green-400 font-mono mt-3">{id}</p>

        {/* ✅ دکمه با تم DaisyUI */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn btn-info mt-6"
        >
          Soft Reserve
        </button>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-[#2a2a2a] rounded-2xl p-8 w-[400px] max-w-full text-center shadow-xl">
              <h2 className="text-white text-xl mb-4">Soft Reserve Box</h2>
              <p className="text-gray-300 mb-6">
                این باکس می‌تواند محتوا داشته باشد.
              </p>

              <button
                onClick={() => setIsModalOpen(false)}
                className="btn btn-error"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
