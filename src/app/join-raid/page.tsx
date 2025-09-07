"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

export default function JoinRaidPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const images = queryParams.getAll("selectedImages");
    setSelectedImages(images);

    if (session) {
      setUserInfo({
        name: session.user?.name || "Name not available",
        email: session.user?.email || "Email not available",
      });
    }
  }, [session]);

  // Checking loading status
  if (status === "loading") {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold">Raid Information</h1>

      <div className="bg-white shadow-md rounded-xl p-6 w-96 text-center mt-6">
        <h2 className="text-xl font-semibold mb-4">User Information</h2>
        <p><strong>Name:</strong> {userInfo.name}</p>
        <p><strong>Email:</strong> {userInfo.email}</p>

        <h2 className="text-xl font-semibold mt-6">Selected Images</h2>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {selectedImages.length > 0 ? (
            selectedImages.map((img, idx) => (
              <div key={idx} className="w-[250px] h-[250px] overflow-hidden rounded-lg shadow-md">
                <img src={img} alt={`selected-${idx}`} className="w-full h-full object-cover" />
              </div>
            ))
          ) : (
            <p>No images selected.</p>
          )}
        </div>
      </div>

      <button
        onClick={() => router.push("/")} // Go back to the main page
        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Go back to the main page
      </button>
    </div>
  );
}
