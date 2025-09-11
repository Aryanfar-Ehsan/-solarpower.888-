"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import "./raid.css";

const classes = [
  { name: "Druid", img: "https://img.rankedboost.com/wp-content/uploads/2019/05/WoW-Classic-Druid-Guide.png" },
  { name: "Hunter", img: "https://img.rankedboost.com/wp-content/uploads/2019/05/WoW-Classic-Hunter-Guide.png" },
  { name: "Mage", img: "https://i.redd.it/wy6c49nic9w21.jpg" },
  { name: "Paladin", img: "https://i.pinimg.com/474x/29/ac/2b/29ac2bd5b549f738ad11c2c751e921fe.jpg" },
  { name: "Priest", img: "https://wowclassicpriest.wordpress.com/wp-content/uploads/2017/09/wow-vanilla-priest.png?w=240" },
  { name: "Rogue", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLZVvLfiNfwBsnpawuaTCV77ungdLkisIV3Q&s" },
  { name: "Warlock", img: "https://img.rankedboost.com/wp-content/uploads/2019/05/WoW-Classic-Warlock-Guide.png" },
  { name: "Warrior", img: "https://img.rankedboost.com/wp-content/uploads/2019/05/WoW-Classic-Warrior-Guide.png" },
];
type RaidItem = { 
  name: string; 
  img: string; 
  softReserve?: { name: string; class: { name: string; img: string } }[];
};

export default function RaidPage() {
  const [raidDateTime, setRaidDateTime] = useState<string | null>(null);

  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
type RaidItem = { name: string; img: string };
const [items, setItems] = useState<RaidItem[]>([]);

const [searchItem, setSearchItem] = useState("");
const [selectedItem, setSelectedItem] = useState<string | null>(null);
const [showItems, setShowItems] = useState(false);
  // ClassSelector state
  const [search, setSearch] = useState("");
 const [selectedClass, setSelectedClass] = useState<{ name: string; img: string } | null>(null);
// اضافه کن کنار بقیه state ها
const [playerName, setPlayerName] = useState("");

useEffect(() => {
  const storedDate = localStorage.getItem(`raidDate_${id}`);
  if (storedDate) {
    setRaidDateTime(JSON.parse(storedDate));
  }
}, [id]);


  const filteredClasses = classes.filter(c =>
    c.name.toLowerCase().startsWith(search.toLowerCase())
  );
useEffect(() => {
  const savedItems = localStorage.getItem("raidItems");
  if (savedItems) {
    setItems(JSON.parse(savedItems) as RaidItem[]);
  } else {
    const defaultItems: RaidItem[] = [
      { name: "Amulet of Foul Warding", img: "https://uploadkon.ir/uploads/40af01_25neck.png" },
      { name: "Barrage Shoulders", img: "https://uploadkon.ir/uploads/9ee601_252.jpg" },
      { name: "Beetle Scaled Wristguards", img: "https://uploadkon.ir/uploads/756101_253.jpg" },
      { name: "Boots of the Fallen Prophet", img: "https://uploadkon.ir/uploads/b0f901_254.jpg" }
    ];
    setItems(defaultItems);
    localStorage.setItem("raidItems", JSON.stringify(defaultItems));
  }
}, []);


  return (
    <div className="flex items-center justify-center min-h-screen bg-[#252525] p-4">
      <div className="w-[1800px] raid-box h-[850px] flex flex-col items-center justify-center bg-[#2a2a2a] rounded-2xl p-12">
        <h1 className="text-white text-3xl mb-6 text-center">Welcome to Raid</h1>
        <p className="text-green-400 font-mono mb-6">{id}</p>

        {/* دکمه Soft Reserve / Join */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-all"
        >
          Soft Reserve / Join
        </button>

        {/* نمایش زمان انتخاب‌شده */}
        {selectedTime && (
          <p className="text-yellow-400 mt-3">Selected Raid Time: {selectedTime}</p>
        )}

        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-[#2a2a2a] rounded-2xl p-8 w-[800px] max-w-full text-center shadow-xl flex flex-col gap-6">
              <h2 className="text-white text-2xl font-bold">Soft-reserve</h2>

              {/* ردیف اول ۲ تکس‌باکس */}
              <div className="grid grid-cols-2 gap-4">
              <input
  type="text"
  placeholder="Name"
  value={playerName}
  onChange={(e) => setPlayerName(e.target.value)}
  className="p-3 rounded-lg bg-[#1e1e1e] text-white border border-gray-600"
/>

                <input
                  type="text"
                  placeholder="Note"
                  className="p-3 rounded-lg bg-[#1e1e1e] text-white border border-gray-600"
                />
              </div>

              {/* ردیف دوم ۲ تکس‌باکس */}
              <div className="grid grid-cols-2 gap-4">
                {/* ClassSelector */}
                <div className="relative w-full">
                 {selectedClass && (
  <div className="flex items-center gap-2 mb-2">
    <img src={selectedClass.img} alt={selectedClass.name} className="w-6 h-6 rounded-full" />
    <span className="text-white">{selectedClass.name}</span>
  </div>
)}

                  <input
                    type="text"
                    placeholder="Class"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-3 rounded-lg bg-[#1e1e1e] text-white border border-gray-600"
                  />
                 {search && search !== selectedClass && (

                    <div className="absolute bg-[#2a2a2a] border border-gray-600 w-full mt-1 rounded-lg max-h-48 overflow-y-auto z-50">
                      {filteredClasses.map((c) => (
                        <div
                          key={c.name}
                          className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-700"
                         onClick={() => {
  setSelectedClass(c);
  setSearch("");
}}

                        >
                          <img src={c.img} alt={c.name} className="w-6 h-6 rounded-full" />
                          <span className="text-white">{c.name}</span>
                        </div>
                      ))}
                      {filteredClasses.length === 0 && (
                        <div className="p-2 text-gray-400">No results</div>
                      )}
                    </div>
                  )}
                </div>

                <input
                  type="text"
                  placeholder="Class Spec"
                  className="p-3 rounded-lg bg-[#1e1e1e] text-white border border-gray-600"
                />
              </div>

              {/* تکس‌باکس کشیده زیر */}
            <div className="relative w-full">
  <input
    type="text"
    placeholder="Soft Reserv"
    value={searchItem}
    onChange={(e) => setSearchItem(e.target.value)}
    onFocus={() => setShowItems(true)}
    className="p-3 rounded-lg bg-[#1e1e1e] text-white border border-gray-600 w-full"
  />

{showItems && (
  <div className="absolute bg-[#2a2a2a] border border-gray-600 w-full mt-1 rounded-lg max-h-48 overflow-y-auto z-50">
    {items
      .filter((i) => i.name.toLowerCase().includes(searchItem.toLowerCase()))
      .map((item) => (
        <div
          key={item.name}
          className="p-2 cursor-pointer hover:bg-gray-700 text-white flex items-center gap-2"
          onClick={() => {
            setSelectedItem(item.name);
            setSearchItem(item.name);
            setShowItems(false);
          }}
        >
          <img src={item.img} alt={item.name} className="w-6 h-6 rounded-full" />
          {item.name}
        </div>
      ))}
    {items.length === 0 && (
      <div className="p-2 text-gray-400">No results</div>
    )}
  </div>
)}


</div>



              {/* دکمه‌های پایین */}
              <div className="flex justify-between mt-4">
<button
  onClick={() => {
    if (!playerName || !searchItem || !selectedClass) {
      alert("Please fill in all fields!");
      return;
    }

    const raidItemsKey = `raidItems_${id}`;

    // 1. تلاش برای خواندن آرایه‌ی فعلی مخصوص این raid id
    let raidItems = JSON.parse(localStorage.getItem(raidItemsKey) || "[]");

    // 2. اگر خالی بود، از کلید عمومی یا از state items استفاده کن تا initialize شود
    if (!raidItems || raidItems.length === 0) {
      const fallback = JSON.parse(localStorage.getItem("raidItems") || "[]");
      if (fallback && fallback.length) {
        raidItems = fallback;
      } else {
        // ساختار پایه از items که در همین صفحه تعریف شده
        raidItems = items.map((it) => ({ name: it.name, img: it.img, softReserve: [] }));
      }
    }

    // 3. اضافه کردن رزرو جدید به آیتم درست
    const updatedItems = raidItems.map((item: any) => {
      if (item.name === searchItem) {
        const existing = item.softReserve || [];
        return {
          ...item,
          softReserve: [
            ...existing,
            { name: playerName, class: selectedClass } // همان ساختاری که create انتظار دارد
          ]
        };
      }
      return item;
    });

    // 4. ذخیره در localStorage با کلید مخصوص id
    localStorage.setItem(raidItemsKey, JSON.stringify(updatedItems));

    // 5. هدایت به صفحه create با همان id
    window.location.href = `/create?id=${id}`;
  }}
  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-all"
>
  Reserve
</button>

{raidDateTime && (
  <p className="text-white mb-4">
    Raid Date: {raidDateTime}
  </p>
)}





              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
