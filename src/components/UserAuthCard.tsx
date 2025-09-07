"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function UserAuthCard() {
  const { data: session } = useSession();

  if (!session) {
    return (
      <div className="p-4 border rounded-lg text-center">
        <p>👋 لطفاً وارد شوید</p>
        <button
          onClick={() => signIn("discord")}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          ورود با Discord
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 border rounded-lg flex items-center gap-3">
      <img
        src={session.user?.image || ""}
        alt={session.user?.name || ""}  
        className="w-10 h-10 rounded-full"
      />
      <span>{session.user?.name}</span>
      <button
        onClick={() => signOut()}
        className="ml-4 px-3 py-1 bg-red-500 text-white rounded-lg"
      >
        خروج
      </button>
    </div>
  );
}
