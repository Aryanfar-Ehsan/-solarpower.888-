"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";

export default function LeaderInfoPage() {
  const { data: session } = useSession();
  const [selectedRaid, setSelectedRaid] = useState("");
  const [selectedFaction, setSelectedFaction] = useState("");
  const [linkVisible, setLinkVisible] = useState(false);
  const [inviteLink, setInviteLink] = useState("");

  // بررسی پر بودن اطلاعات
  const allFilled = session?.user && selectedRaid && selectedFaction;

  useEffect(() => {
    if (allFilled) {
      const url =
        typeof window !== "undefined" ? window.location.origin : "";
      setInviteLink(
        `${url}/friend?leader=${encodeURIComponent(
          session.user?.name || "Leader"
        )}&raid=${encodeURIComponent(selectedRaid)}&faction=${encodeURIComponent(
          selectedFaction
        )}`
      );
    }
  }, [allFilled, session, selectedRaid, selectedFaction]);

  if (!session) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>لطفا ابتدا وارد شوید...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 gap-6 p-6">
      <h1 className="text-2xl font-bold">اطلاعات لیدر</h1>

      {/* نمایش اطلاعات کاربر */}
      <div className="bg-white shadow-md rounded-xl p-6 w-96 text-center">
        <img
          src={session.user?.image || ""}
          alt="avatar"
          className="w-20 h-20 rounded-full mx-auto mb-4"
        />
        <p>
          <strong>نام:</strong> {session.user?.name}
        </p>
        <p>
          <strong>ایمیل:</strong> {session.user?.email}
        </p>
      </div>

      {/* لیست Raid */}
      <div className="flex flex-col items-center gap-2">
        <label htmlFor="raids" className="font-medium">
          انتخاب Raid:
        </label>
        <select
          id="raids"
          value={selectedRaid}
          onChange={(e) => setSelectedRaid(e.target.value)}
          className="border rounded-lg p-2"
        >
          <option value="">-- انتخاب کنید --</option>
          <option value="aq40">AQ40</option>
          <option value="hyjal">Hyjal</option>
          <option value="karazhan">Karazhan</option>
        </select>
      </div>

      {/* انتخاب Faction */}
      <div className="flex gap-4">
        <button
          className={`px-6 py-2 rounded-lg ${
            selectedFaction === "horde"
              ? "bg-red-600 text-white"
              : "bg-gray-200"
          }`}
          onClick={() => setSelectedFaction("horde")}
        >
          Horde
        </button>
        <button
          className={`px-6 py-2 rounded-lg ${
            selectedFaction === "aliens"
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
          onClick={() => setSelectedFaction("aliens")}
        >
          Aliyens
        </button>
      </div>

      {/* دکمه Create */}
      <button
        disabled={!allFilled}
        onClick={() => setLinkVisible(true)}
        className={`px-6 py-2 rounded-lg ${
          allFilled
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-gray-400 text-gray-200 cursor-not-allowed"
        }`}
      >
        Create
      </button>

      {/* لینک دعوت */}
      {linkVisible && inviteLink && (
        <div className="mt-4">
          <p className="text-sm text-gray-600">لینک دعوت شما:</p>
          <a
            href={inviteLink}
            className="text-blue-600 underline break-all"
            target="_blank"
            rel="noopener noreferrer"
          >
            {inviteLink}
          </a>
        </div>
      )}
    </div>
  );
}
