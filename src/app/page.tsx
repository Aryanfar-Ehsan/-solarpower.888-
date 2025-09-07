"use client";

import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation.js";
import { useRouter } from "next/navigation.js";
import { useQuery } from "@/useQuery.ts";
import { pageDataByIdFn } from "@/_fakeApi.ts";
import { v4 as uuidv4 } from "uuid"; 
import { api } from "@/_fakeApi.ts";

import { useMutation } from "../useMutation.ts";
import { savePageDataFn } from "@/_fakeApi.ts";

export default function Home() {
  
  const router = useRouter();
const savePageData = useMutation(savePageDataFn);
 const [selected, setSelected] = useState<string | null>(null);
  const [faction, setFaction] = useState<"Horde" | "Alliance" | null>(null);
  const [softReserve, setSoftReserve] = useState<string | "">("");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [characterNote, setCharacterNote] = useState(true);
  const [itemClassRestriction, setItemClassRestriction] = useState(true);
  const [allowDuplicate, setAllowDuplicate] = useState(true);
  const [discordEnabled, setDiscordEnabled] = useState(false);
  const [raid, setRaid] = useState<string | "">("");
const [raidLink, setRaidLink] = useState(""); // state لینک
  // 👇 state جدید برای softReserve
  // 👇 اینجا قرار می‌گیرد
const pageData = useQuery(pageDataByIdFn, "someId"); // "someId" را با id واقعی جایگزین کن
useEffect(() => {
  if (pageData) {
    setSelected(pageData.selected);
    setFaction(pageData.faction);
    setSoftReserve(pageData.softReserve);
    setShowAdvanced(pageData.showAdvanced);
    setCharacterNote(pageData.characterNote);
    setItemClassRestriction(pageData.itemClassRestriction);
    setAllowDuplicate(pageData.allowDuplicate);
  }
}, [pageData]);
  const savePageDataMutation = useMutation(savePageDataFn);

  const handleSelect = (id: string) => setSelected(id);

  const images = [
    { id: "classic", url: "https://uploadkon.ir/uploads/f8af29_25classic.jpeg", label: "Classic" },
    { id: "tbc", url: "https://uploadkon.ir/uploads/80b929_25tbc.jpeg", label: "TBC" },
    { id: "lichking", url: "https://uploadkon.ir/uploads/f0d729_25lichking.jpeg", label: "Lich King" },
    { id: "kata", url: "https://uploadkon.ir/uploads/0eaf29_25kata.jpeg", label: "Cataclysm" },
    { id: "panda", url: "https://uploadkon.ir/uploads/9fa529_25panda.jpeg", label: "Pandaria" },
  ];

  const searchParams = useSearchParams();

  useEffect(() => {
    const saved = localStorage.getItem("pageData");
    if (saved) {
      const data = JSON.parse(saved);
      if (data.selected) setSelected(data.selected);
      if (data.faction) setFaction(data.faction);
      if (data.showAdvanced) setShowAdvanced(data.showAdvanced);
      if (data.characterNote !== undefined) setCharacterNote(data.characterNote);
      if (data.itemClassRestriction !== undefined) setItemClassRestriction(data.itemClassRestriction);
      if (data.allowDuplicate !== undefined) setAllowDuplicate(data.allowDuplicate);
      if (data.softReserve !== undefined) setSoftReserve(data.softReserve); // 👈 اضافه شد
    }

    if (searchParams.get("success") === "true") {
      setDiscordEnabled(true);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen w-full bg-[#252525] flex items-start justify-center pt-4 px-8">
  {/* ✅ تغییر داده شد */}
  <div 
    className="shadow-2xl flex flex-col items-center bg-[#2a2a2a] p-10"
    style={{
      width: "100%", // 4cm از راست + 4cm از چپ
      margin: "0 auto",          // وسط‌چین شدن
      maxWidth: "1200px",
      borderRadius: "24px",      // گوشه‌های گرد
      overflow: "hidden",        // جلوگیری از تیز شدن محتوا در گوشه‌ها
    }}
  >


        <h1 className="text-4xl font-extrabold text-white mb-4 text-center">
          ClassicWoW soft-reserve utility
        </h1>

        <div className="flex flex-wrap gap-4 justify-center mb-20"> 
          {images.map((img) => (
            <div
              key={img.id}
              onClick={() => handleSelect(img.id)}
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '32px',
                overflow: 'hidden',
                border: selected === img.id ? '4px solid red' : '4px solid transparent',
                cursor: 'pointer',
              }}
            >
              <img
                src={img.url}
                alt={img.label}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>

        <div style={{ minHeight: '30px' }}></div>

        <div className="flex w-full justify-center gap-6 mt-8">
          <div className="flex flex-col items-start w-[300px]">
            <div className="flex items-center mb-2 w-full">
              <span className="text-white text-lg mr-4">Raids</span>
              <select
                value={raid || ""}
  onChange={(e) => setRaid(e.target.value)}
                className="flex-1 px-4 py-4 text-lg rounded-lg bg-gray-800 text-white border border-gray-600"
              >
                <option value="" disabled>    </option>
  <option value="Aq40">Aq40</option>
  <option value="Hyjall">Hyjall</option>
  <option value="Zullaman">Zullaman</option>
</select>
            </div>

            <div style={{ minHeight: '20px' }}></div>
            <span className="text-white text-sm mt-1 mb-2">Faction</span>

            <div className="flex flex-col gap-2 mb-2">
              <div className="flex gap-3">
                <button
                  onClick={() => setFaction("Horde")}
                  style={{
                    marginLeft: '120px',
                    minWidth: '90px',
                    minHeight: '30px',
                    border: faction === "Horde" ? '2px solid red' : '2px solid transparent',
                  borderRadius: "6px"
                  }}
                  className="flex items-center gap-2 px-2 py-1 text-sm rounded text-white bg-gray-600"
                >
                  <img
                    src="https://m.media-amazon.com/images/I/31i3pz3va1L._AC_SX466_.jpg"
                    alt="Horde"
                    style={{ width: '18px', height: '18px' }}
                  />
                  Horde
                </button>

                <button
                  onClick={() => setFaction("Alliance")}
                  style={{
                    minWidth: '90px',
                    minHeight: '30px',
                    border: faction === "Alliance" ? '2px solid blue' : '2px solid transparent',
                  borderRadius: "6px"
                  }}
                  className="flex items-center gap-2 px-2 py-1 text-sm rounded text-white bg-gray-600"
                >
                  <img
                    src="https://carbannerflags.com/cdn/shop/products/reb_alliance_flag_23_600x.png?v=1580085138"
                    alt="Alliance"
                    style={{ width: '18px', height: '18px' }}
                  />
                  Alliance
                </button>
              </div>
            </div>

            <div style={{ minHeight: '10px' }}></div>
            <span className="text-white text-sm mt-2 mb-2">Soft-reserves</span>
            <div className="flex flex-col w-full">
              <input
  type="number"
  min={1}
  max={10}
  placeholder="Type a number between 1 to 10"
  value={softReserve ?? ""} // هیچ وقت undefined نمیشه
  onChange={(e) => setSoftReserve(e.target.value)}
  className="px-3 py-3 rounded-lg bg-gray-800 text-white border border-gray-600"
/>
              <p className="text-xs text-gray-400 mt-1">Per character soft-reserve limit</p>

              <button
                className="btn btn-dash mt-3"
                
                onClick={() => {
                  const data = {
                    raid,
                    selected,
                    faction,
                    showAdvanced,
                    characterNote,
                    itemClassRestriction,
                    allowDuplicate,
                    softReserve, // 👈 اضافه شد
                  };
                  localStorage.setItem("pageData", JSON.stringify(data));
                  signIn("discord", { callbackUrl: window.location.href + "?success=true" });
                }}
                style={{
                  marginLeft: '120px',
                  backgroundColor: discordEnabled ? "#2563EB" : "#374151",
                  color: discordEnabled ? "#ffffff" : "#d1d5db",
                }}
              >
                {discordEnabled ? "Discord Protection Enabled" : "Discord Protection Disabled"}
              </button>

              <div style={{ minHeight: '10px' }}></div>
              <button 
                className="btn btn-dash mt-3"
                onClick={() => setShowAdvanced(!showAdvanced)}
                style={{marginLeft: '120px',borderRadius: "6px"}}
              >
                Advanced Setting
              </button>

              {showAdvanced && (
                <div className="w-full mt-2 p-4 rounded-lg" style={{ marginLeft: '55px',backgroundColor: "#1e1e1e" }}>
                  <input
                    style={{marginLeft: '55px'}}
                    type="number"
                    className="px-3 py-3 rounded-lg bg-gray-800 text-white border border-gray-600 mb-3"
                    placeholder="Item soft-reserve limit"
                  />
                  <input
                    style={{marginLeft: '55px'}}
                    type="number"
                    className="px-3 py-3 rounded-lg bg-gray-800 text-white border border-gray-600 mb-4"
                    placeholder="+1 Modifier"
                  />
                  <div className="flex flex-col gap-3">
                    <label className="flex items-center gap-3">
                      <input
                        style={{marginLeft: '55px'}}
                        type="checkbox"
                        checked={characterNote}
                        onChange={() => setCharacterNote(!characterNote)}
                        className="toggle toggle-info"
                      />
                      <span className="text-white">{characterNote ? "Enable" : "Disable"} Character Note</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input
                        style={{marginLeft: '55px'}}
                        type="checkbox"
                        checked={itemClassRestriction}
                        onChange={() => setItemClassRestriction(!itemClassRestriction)}
                        className="toggle toggle-info"
                      />
                      <span className="text-white">{itemClassRestriction ? "Enable" : "Disable"} Item Class Restriction</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input
                        style={{marginLeft: '55px'}}
                        type="checkbox"
                        checked={allowDuplicate}
                        onChange={() => setAllowDuplicate(!allowDuplicate)}
                        className="toggle toggle-info"
                      />
                      <span className="text-white">{allowDuplicate ? "Enable" : "Disable"} Allow Duplicate</span>
                    </label>
                  </div>
                </div>
              )}
            </div>

            <div style={{ minHeight: '30px' }}></div>
       


<button
  onClick={async () => {
    if (!raid) {
  alert("⚠️ لطفا Raid را انتخاب کنید.");
  return;
}

    if (!selected) {
      alert("⚠️ لطفا یک Version انتخاب کنید.");
      return;
    }
    if (!faction) {
      alert("⚠️ لطفا Faction رو انتخاب کنید.");
      return;
    }
    if (!softReserve || softReserve < 1 || softReserve > 10) {
      alert("⚠️ لطفا یک عدد بین 1 تا 10 برای Soft-reserve وارد کنید.");
      return;
    }
    if (!discordEnabled) {
      alert("⚠️ لطفا Discord Protection را فعال کنید.");
      return;
    }
const uniqueId = uuidv4();
    // ذخیره داده‌ها در Convex (fakeApi)
    const savedId = await savePageData.mutate({
      raid,
      selected,
      faction,
      showAdvanced,
      characterNote,
      itemClassRestriction,
      allowDuplicate,
      softReserve,
    });

setRaidLink(`${window.location.origin}/raid/${uniqueId}`);

    // هدایت به صفحه دوم با id
    router.push(`/create?id=${savedId}`);
  }}
  className="btn mt-6"
  style={{
    marginLeft: '40px',
    padding: "12px 24px",
    backgroundColor: "#4ade80",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px"
  }}
>
  Create
</button>



          </div>

          <div style={{ marginLeft: '40px' }}></div>
          <iframe
            className="w-[280px] h-[160px] rounded"
            src="https://www.youtube.com/embed/0sV6Ht1WT00?autoplay=1&mute=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}
