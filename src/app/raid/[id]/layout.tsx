// 📂 app/raid/[id]/layout.tsx
export default function RaidLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-[#252525]"> {/* ثابت نگه می‌داریم */}
        <div className="flex items-center justify-center min-h-screen p-4">
          {children}
        </div>
      </body>
    </html>
  );
}
