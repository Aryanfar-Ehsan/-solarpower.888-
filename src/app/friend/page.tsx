"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function FriendPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [leader, setLeader] = useState<string | null>(null);
  const [raid, setRaid] = useState<string | null>(null);
  const [faction, setFaction] = useState<string | null>(null);

  // Fetching data from localStorage initially
  useEffect(() => {
    const storedLeader = localStorage.getItem("leader");
    const storedRaid = localStorage.getItem("raid");
    const storedFaction = localStorage.getItem("faction");

    if (storedLeader && storedRaid && storedFaction) {
      setLeader(storedLeader);
      setRaid(storedRaid);
      setFaction(storedFaction);
    } else {
      const leaderFromUrl = searchParams.get("leader");
      const raidFromUrl = searchParams.get("raid");
      const factionFromUrl = searchParams.get("faction");

      if (leaderFromUrl && raidFromUrl && factionFromUrl) {
        setLeader(leaderFromUrl);
        setRaid(raidFromUrl);
        setFaction(factionFromUrl);

        localStorage.setItem("leader", leaderFromUrl);
        localStorage.setItem("raid", raidFromUrl);
        localStorage.setItem("faction", factionFromUrl);
      }
    }
  }, [searchParams]);

  // Image list
  const images = [
    "https://uploadkon.ir/uploads/b0ac28_251.jpg",
    "https://uploadkon.ir/uploads/7f8328_252.jpg",
    "https://uploadkon.ir/uploads/11de28_253.jpg",
    "https://uploadkon.ir/uploads/722928_254.jpg",
    "https://uploadkon.ir/uploads/4f4728_255.jpg",
  ];

  const [selected, setSelected] = useState<string[]>([]);

  const toggleSelection = (img: string) => {
    if (selected.includes(img)) {
      setSelected(selected.filter((s) => s !== img));
    } else {
      if (selected.length < 3) {
        setSelected([...selected, img]);
      } else {
        alert("You can only select up to 3 images!");
      }
    }
  };

  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  // Convert selected images array to query params
  const selectedImagesQuery = selected.map((img) => `selectedImages=${encodeURIComponent(img)}`).join("&");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 gap-6 p-6">
      <h1 className="text-2xl font-bold">Raid Invitation</h1>

      <div className="bg-white shadow-md rounded-xl p-6 w-96 text-center">
        <p>
          <strong>Leader: </strong> {leader || "Anonymous"}
        </p>
        <p>
          <strong>Raid: </strong> {raid || "Not Selected"}
        </p>
        <p>
          <strong>Faction: </strong> {faction || "Unknown"}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {images.map((img, idx) => (
          <label key={idx} className="flex flex-col items-center cursor-pointer">
            <div className="w-[250px] h-[250px] overflow-hidden rounded-lg shadow-md border-4">
              <img
                src={img}
                alt={`option-${idx}`}
                className={`w-full h-full object-cover ${
                  selected.includes(img) ? "border-green-500" : "border-transparent"
                }`}
              />
            </div>
            <input
              type="checkbox"
              checked={selected.includes(img)}
              onChange={() => toggleSelection(img)}
              className="mt-2"
            />
          </label>
        ))}
      </div>

      <button
        className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        onClick={() => router.push(`/join-raid?${selectedImagesQuery}`)} // Redirect to new page
      >
        Join Raid
      </button>

      <button
        onClick={() =>
          signIn("discord", {
            callbackUrl: "/friend", // Redirect to the same page after login
          })
        }
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          backgroundColor: "#e11d48",
          color: "white",
          padding: "0.5rem 1rem",
          borderRadius: "0.5rem",
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          border: "none",
          cursor: "pointer",
        }}
      >
        Login with Discord
      </button>

      {session && (
        <div className="mt-6 text-center">
          <h2 className="text-xl font-semibold">User Information</h2>
          <p>
            <strong>Name:</strong> {session.user?.name || "Name not available"}
          </p>
          <p>
            <strong>Email:</strong> {session.user?.email || "Email not available"}
          </p>
        </div>
      )}
    </div>
  );
}
