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

export default function RaidPage() {
  const { id } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // ClassSelector state
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  useEffect(() => {
    const time = localStorage.getItem("raidTime");
    if (time) setSelectedTime(time);
  }, []);

  const filteredClasses = classes.filter(c =>
    c.name.toLowerCase().startsWith(search.toLowerCase())
  );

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
                  <input
                    type="text"
                    placeholder="Class"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-3 rounded-lg bg-[#1e1e1e] text-white border border-gray-600"
                  />
                  {search && (
                    <div className="absolute bg-[#2a2a2a] border border-gray-600 w-full mt-1 rounded-lg max-h-48 overflow-y-auto z-50">
                      {filteredClasses.map((c) => (
                        <div
                          key={c.name}
                          className="flex items-center gap-2 p-2 cursor-pointer hover:bg-gray-700"
                          onClick={() => {
                            setSelectedClass(c.name);
                            setSearch(c.name);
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
              <input
                type="text"
                placeholder="Soft Reserv"
                className="p-3 rounded-lg bg-[#1e1e1e] text-white border border-gray-600 w-full"
              />

              {/* دکمه‌های پایین */}
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => alert(`Reserved! Class: ${selectedClass}`)}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-all"
                >
                  Reserve
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
