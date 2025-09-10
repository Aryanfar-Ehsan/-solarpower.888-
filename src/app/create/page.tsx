"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "../../useQuery";
import { fetchPageData } from "../../fakeApi";

export default function Create() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const router = useRouter();
  const [raidLink, setRaidLink] = useState("");
  const queryArgs = id ? { id } : null;

  // اصلاح useQuery
  const { data: pageData, loading } = useQuery(fetchPageData, queryArgs);

  const [isEditing, setIsEditing] = useState(false);
  const [raidName, setRaidName] = useState("");
  const [uniqueLink, setUniqueLink] = useState("");
  const [token, setToken] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [tempDateTime, setTempDateTime] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const isSharedView = searchParams.get("view") === "share";

  // مقداردهی raidName بعد از دریافت داده
  useEffect(() => {
    if (pageData) setRaidName(pageData.raid);
  }, [pageData]);

  useEffect(() => {
    if (id) {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      setUniqueLink(`${origin}/raid/${id}`);
    }
  }, [id]);

  if (loading || !pageData) return <div>Loading...</div>;

  return (
    <div
      style={{
        backgroundColor: "#252525",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        color: "#fff",
        padding: "10px",
      }}
    >
      <div
        style={{
          backgroundColor: "#333",
          borderRadius: "12px",
          padding: "25px",
          width: "95%",
          maxWidth: "1100px",
          boxShadow: "0 0 15px rgba(0,0,0,0.6)",
          marginBottom: "20px",
          position: "relative",
        }}
      >
        {/* هدر و لوگو */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "15px",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "28px" }}>{pageData.raid}</h1>
          <img
            src="https://uploadkon.ir/uploads/f8af29_25classic.jpeg"
            alt="logo"
            style={{
              width: "150px",
              height: "100px",
              borderRadius: "12px",
              objectFit: "cover",
            }}
          />
        </div>

        {/* لیبل‌ها */}
        <div
          style={{
            display: "flex",
            flexWrap: "nowrap",
            gap: "8px",
            justifyContent: "center",
            overflowX: "auto",
            marginBottom: "10px",
          }}
        >
          <label style={labelStyle}>Selected: {pageData.selected}</label>
          <label style={labelStyle}>Faction: {pageData.faction}</label>
          <label style={labelStyle}>Soft-reserve: {pageData.softReserve}</label>
          <label style={labelStyle}>
            Character Note: {pageData.characterNote ? "Yes" : "No"}
          </label>
          <label style={labelStyle}>
            Item Class Restriction: {pageData.itemClassRestriction ? "Yes" : "No"}
          </label>
          <label style={labelStyle}>
            Allow Duplicate: {pageData.allowDuplicate ? "Yes" : "No"}
          </label>
          <label style={labelStyle}>
            Show Advanced: {pageData.showAdvanced ? "Yes" : "No"}
          </label>
        </div>

        {/* بقیه کد بدون تغییر */}

        {/* ویرایش */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            margin: "20px 0",
            gap: "10px",
          }}
        >
          {!isEditing ? (
            <button style={buttonStyle} onClick={() => setIsEditing(true)}>
              <img
                src="https://uploadkon.ir/uploads/989c31_25pngtree-orange-shield-protection-png-image-14521938.png"
                alt="shield"
                style={{ width: "20px", height: "20px" }}
              />
              Edit Raid
            </button>
          ) : (
            <>
              <input
                type="text"
                value={raidName}
                onChange={(e) => setRaidName(e.target.value)}
                style={{
                  width: "160px",
                  padding: "5px 8px",
                  borderRadius: "6px",
                  border: "1px solid #888",
                  outline: "none",
                  fontSize: "14px",
                }}
              />
              <button
                style={{
                  ...smallBtn,
                  background: "linear-gradient(135deg, #ccc, #999)",
                }}
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
              <button
                style={{
                  ...smallBtn,
                  background: "linear-gradient(135deg, #28a745, #45c765)",
                }}
                onClick={() => {
                  console.log("Confirmed value:", raidName);
                  setIsEditing(false);
                }}
              >
                Confirm
              </button>
            </>
          )}
        </div>

        {/* Soft-reserve URL */}
        <div style={{ marginBottom: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <p style={{ margin: 0, fontWeight: "bold" }}>
            Soft-reserve URL. Share this with raiders
          </p>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input
              type="text"
              value={uniqueLink}
              readOnly
              style={{
                width: "33%",
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #666",
                backgroundColor: "#1e1e1e",
                color: "#ccc",
                fontSize: "14px",
                cursor: "not-allowed",
              }}
            />
            <button
              onClick={() => {
                navigator.clipboard.writeText(uniqueLink);
                alert("✅ Link copied to clipboard!");
              }}
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#2563EB",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Copy
            </button>
          </div>

          {/* باکس Raidleader و باکس جدید + ویدئو */}
          <div style={{ display: "flex", gap: "20px", marginTop: "15px" }}>
            <div
              style={{
                border: "2px solid orange",
                borderRadius: "8px",
                padding: "15px",
                backgroundColor: "#333",
                width: "33%",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <h3 style={{ color: "white", marginBottom: "8px" }}>Raidleader</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ color: "white", fontWeight: "bold" }}>Token</label>
                <input
                  type="text"
                  readOnly
                  value={token}
                  onFocus={() => {
                    if (!token) setToken(Math.random().toString(36).substring(2, 10));
                  }}
                  style={{
                    backgroundColor: "#333",
                    border: "1px solid #666",
                    color: "#ccc",
                    padding: "6px",
                    borderRadius: "4px",
                    width: "120px",
                    cursor: "pointer",
                  }}
                  placeholder="—"
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ color: "white", fontWeight: "bold" }}>Raid Date</label>
                <input
                  type="text"
                  readOnly
                  value={dateTime}
                  onClick={() => setShowModal(true)}
                  style={{
                    backgroundColor: "#333",
                    border: "1px solid #666",
                    color: "#ccc",
                    padding: "6px",
                    borderRadius: "4px",
                    width: "150px",
                    cursor: "pointer",
                  }}
                  placeholder="Select date & time"
                />
                
              </div>
            </div>

            <div
              style={{
                border: "2px solid orange",
                borderRadius: "8px",
                padding: "15px",
                backgroundColor: "#333",
                width: "150px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {[{ label: "Raid Setting", color: "#ff4500", action: () => alert("Action 1") },
                { label: "Raid unlocked", color: "#32cd32", action: () => alert("Action 2") },
                { label: "Soft Reserv visible", color: "#1e90ff", action: () => alert("Action 3") },
                { label: "Edit / Hard-reserv item", color: "#ffd700", action: () => alert("Action 4") },
                { label: "Edit raid Note ", color: "#ff69b4", action: () => alert("Action 5") },
                { label: "Duplicate Raid ", color: "#8a2be2", action: () => alert("Action 6") }
              ].map((btn, i) => (
                <button
                  key={i}
                  onClick={btn.action}
                  style={{
                    width: "100%",
                    padding: "6px",
                    borderRadius: "4px",
                    border: "none",
                    backgroundColor: btn.color,
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div
              style={{
                width: "300px",
                height: "180px",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 0 10px rgba(0,0,0,0.5)",
                alignSelf: "flex-start",
              }}
            >
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/RNj0gRi15X4?autoplay=1&mute=1&controls=0"
                title="YouTube video player"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: "40px" }}></div>

      {/* جستجو */}
      <div
        style={{
          width: "95%",
          maxWidth: "1100px",
          backgroundColor: "#333",
          borderRadius: "12px",
          padding: "15px",
          color: "#fff",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Search ..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "12px",
            borderRadius: "6px",
            border: "1px solid #666",
            backgroundColor: "#1e1e1e",
            color: "#ccc",
            fontSize: "14px",
          }}
        />

        {/* جدول ادغام‌شده */}
        <Table searchTerm={searchTerm} />

      </div>

      {/* Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              backgroundColor: "#2a2a2a",
              padding: "20px",
              borderRadius: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              minWidth: "300px",
            }}
          >
            <h3 style={{ color: "#fff", margin: 0 }}>Select Raid Date & Time</h3>
            <input
              type="datetime-local"
              value={tempDateTime}
              onChange={(e) => setTempDateTime(e.target.value)}
              style={{
                padding: "6px",
                borderRadius: "4px",
                border: "1px solid #666",
                backgroundColor: "#333",
                color: "#ccc",
              }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: "6px 12px",
                  borderRadius: "6px",
                  border: "none",
                  backgroundColor: "#999",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setDateTime(tempDateTime);
                  localStorage.setItem("raidTime", JSON.stringify(tempDateTime));
                  setShowModal(false);
                }}
                style={{
                  padding: "6px 12px",
                  borderRadius: "6px",
                  border: "none",
                  backgroundColor: "#28a745",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Table component
function Table({ searchTerm }: { searchTerm: string }) {
  const [hovered1, setHovered1] = useState(false);
  const [hovered2, setHovered2] = useState(false);
  const [hovered3, setHovered3] = useState(false);
  const [hovered4, setHovered4] = useState(false);

  return (
    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
      <thead>
        <tr>
          {Array.from({ length: 5 }, (_, i) => (
            <th
              key={i}
              style={{ border: "1px solid #666", padding: "8px", backgroundColor: "#444" }}
            >
              {i === 0
                ? "Name"
                : i === 1
                ? "Slot"
                : i === 2
                ? "ilvl"
                : i === 3
                ? "From"
                : i === 4
                ? "Soft-reservers"
                : `Column ${i + 1}`}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: 15 }, (_, rowIndex) => {
          const rowData = Array.from({ length: 5 }, (_, colIndex) => {
            if (rowIndex === 0 && colIndex === 0) return "Amulet of Foul Warding";
            if (rowIndex === 1 && colIndex === 0) return "Barrage Shoulders";
            if (rowIndex === 2 && colIndex === 0) return "Beetle Scaled Wristguards";
            if (rowIndex === 3 && colIndex === 0) return "Boots of the Fallen Prophet";
            if (rowIndex === 0 && colIndex === 1) return "Neck"; // Row 1 - Col 2
            if (rowIndex === 1 && colIndex === 1) return "Shoulder"; // Row 1 - Col 2
            if (rowIndex === 2 && colIndex === 1) return "Wrist"; // Row 1 - Col 2
            if (rowIndex === 3 && colIndex === 1) return "feet"; // Row 1 - Col 2
            if (rowIndex === 0 && colIndex === 2) return "73"; // Row 1 - Col 2
            if (rowIndex === 1 && colIndex === 2) return "73"; // Row 1 - Col 2
            if (rowIndex === 2 && colIndex === 2) return "73"; // Row 1 - Col 2
            if (rowIndex === 3 && colIndex === 2) return "73"; // Row 1 - Col 2
            if (rowIndex === 0 && colIndex === 3) return "The Prophet Skeram"; // Row 1 - Col 2
                    if (rowIndex === 1 && colIndex === 3) return "The Prophet Skeram"; // Row 1 - Col 2
                            if (rowIndex === 2 && colIndex === 3) return "The Prophet Skeram"; // Row 1 - Col 2
                                    if (rowIndex === 3 && colIndex === 3) return "The Prophet Skeram"; // Row 1 - Col 2
           if (rowIndex === 0 && colIndex === 4) return ""; 
           if (rowIndex === 1 && colIndex === 4) return ""; 
           if (rowIndex === 2 && colIndex === 4) return ""; 
           if (rowIndex === 3 && colIndex === 4) return ""; 
           
                                    return `Row ${rowIndex + 1} - Col ${colIndex + 1}`;
          });

          if (!rowData.some(cell => cell.toLowerCase().includes(searchTerm.toLowerCase()))) return null;

          return (
            <tr key={rowIndex}>
              {rowData.map((cell, colIndex) => (
                <td
                  key={colIndex}
                  style={{ border: "1px solid #666", padding: "8px", position: "relative" }}
                >
                  {rowIndex === 0 && colIndex === 0 ? (
                    <div
                      style={{ position: "relative", display: "inline-block" }}
                      onMouseEnter={() => setHovered1(true)}
                      onMouseLeave={() => setHovered1(false)}
                    >
                      <a
                        href="https://wowhead.com/classic/item=21702"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#4da6ff", textDecoration: "underline" }}
                      >
                        {cell}
                      </a>
                      <div
                        style={{
                          opacity: hovered1 ? 1 : 0,
                          transition: "opacity 0.3s ease",
                          position: "absolute",
                          top: "0",
                          left: "100%",
                          marginLeft: "8px",
                          backgroundColor: "#222",
                          border: "1px solid #999",
                          borderRadius: "6px",
                          padding: "10px",
                          zIndex: 100,
                          width: "230px",
                        }}
                      >
                        <img
                          src="https://uploadkon.ir/uploads/40af01_25neck.png"
                          alt="Amulet of Foul Warding"
                          style={{
                            width: "200px",
                            height: "128px",
                            display: "block",
                            marginBottom: "8px",
                            borderRadius: "6px",
                          }}
                        />
                      </div>
                    </div>
                  ) : rowIndex === 1 && colIndex === 0 ? (
                    <div
                      style={{ position: "relative", display: "inline-block" }}
                      onMouseEnter={() => setHovered2(true)}
                      onMouseLeave={() => setHovered2(false)}
                    >
                      <a
                        href="https://uploadkon.ir/uploads/9ee601_252.jpg"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#4da6ff", textDecoration: "underline" }}
                      >
                        {cell}
                      </a>
                      <div
                        style={{
                          opacity: hovered2 ? 1 : 0,
                          transition: "opacity 0.3s ease",
                          position: "absolute",
                          top: "0",
                          left: "100%",
                          marginLeft: "8px",
                          backgroundColor: "#222",
                          border: "1px solid #999",
                          borderRadius: "6px",
                          padding: "10px",
                          zIndex: 100,
                          width: "230px",
                        }}
                      >
                        <img
                          src="https://uploadkon.ir/uploads/9ee601_252.jpg"
                          alt="Second Item"
                          style={{
                            width: "200px",
                            height: "128px",
                            display: "block",
                            marginBottom: "8px",
                            borderRadius: "6px",
                          }}
                        />
                      </div>
                    </div>
                  ) : rowIndex === 2 && colIndex === 0 ? (
                    <div
                      style={{ position: "relative", display: "inline-block" }}
                      onMouseEnter={() => setHovered3(true)}
                      onMouseLeave={() => setHovered3(false)}
                    >
                      <a
                        href="https://uploadkon.ir/uploads/756101_253.jpg"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#4da6ff", textDecoration: "underline" }}
                      >
                        {cell}
                      </a>
                      <div
                        style={{
                          opacity: hovered3 ? 1 : 0,
                          transition: "opacity 0.3s ease",
                          position: "absolute",
                          top: "0",
                          left: "100%",
                          marginLeft: "8px",
                          backgroundColor: "#222",
                          border: "1px solid #999",
                          borderRadius: "6px",
                          padding: "10px",
                          zIndex: 100,
                          width: "230px",
                        }}
                      >
                        <img
                          src="https://uploadkon.ir/uploads/756101_253.jpg"
                          alt="Third Item"
                          style={{
                            width: "200px",
                            height: "128px",
                            display: "block",
                            marginBottom: "8px",
                            borderRadius: "6px",
                          }}
                        />
                      </div>
                    </div>
                  ) : rowIndex === 3 && colIndex === 0 ? (
                    <div
                      style={{ position: "relative", display: "inline-block" }}
                      onMouseEnter={() => setHovered4(true)}
                      onMouseLeave={() => setHovered4(false)}
                    >
                      <a
                        href="https://uploadkon.ir/uploads/b0f901_254.jpg"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#4da6ff", textDecoration: "underline" }}
                      >
                        {cell}
                      </a>
                      <div
                        style={{
                          opacity: hovered4 ? 1 : 0,
                          transition: "opacity 0.3s ease",
                          position: "absolute",
                          top: "0",
                          left: "100%",
                          marginLeft: "8px",
                          backgroundColor: "#222",
                          border: "1px solid #999",
                          borderRadius: "6px",
                          padding: "10px",
                          zIndex: 100,
                          width: "230px",
                        }}
                      >
                        <img
                          src="https://uploadkon.ir/uploads/b0f901_254.jpg"
                          alt="Fourth Item"
                          style={{
                            width: "200px",
                            height: "128px",
                            display: "block",
                            marginBottom: "8px",
                            borderRadius: "6px",
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}



const labelStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #87ceeb, #00bfff)",
  padding: "5px 10px",
  borderRadius: "6px",
  fontSize: "12px",
  whiteSpace: "nowrap",
  color: "#000",
  fontWeight: "bold",
};

const buttonStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  background: "linear-gradient(135deg, #ff8c00, #ffa500)",
  border: "none",
  borderRadius: "8px",
  padding: "10px 20px",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 0 8px rgba(0,0,0,0.4)",
};

const smallBtn: React.CSSProperties = {
  border: "none",
  borderRadius: "6px",
  padding: "8px 14px",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 0 6px rgba(0,0,0,0.3)",
};
