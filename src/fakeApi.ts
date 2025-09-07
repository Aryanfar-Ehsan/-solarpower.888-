// src/_fakeApi.ts

export interface PageData {
  selected: string;
  faction: "Horde" | "Alliance";
  softReserve: number;
  characterNote: boolean;
  itemClassRestriction: boolean;
  allowDuplicate: boolean;
  showAdvanced: boolean;
}

// شبیه‌سازی fetch برای useQuery
export async function fetchPageData(id: string): Promise<PageData> {
  // می‌توانی localStorage یا داده mock استفاده کنی
  const saved = localStorage.getItem("pageData_" + id);
  if (saved) return JSON.parse(saved);

  // مقدار پیش‌فرض اگر چیزی ذخیره نشده
  return {
    selected: "classic",
    faction: "Horde",
    softReserve: 5,
    characterNote: true,
    itemClassRestriction: false,
    allowDuplicate: true,
    showAdvanced: false,
  };
}

// شبیه‌سازی save برای useMutation
export async function savePageDataFn(data: PageData): Promise<string> {
  const id = Date.now().toString(); // تولید یک id ساده
  localStorage.setItem("pageData_" + id, JSON.stringify(data));
  return id;
}
