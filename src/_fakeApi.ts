// src/_fakeApi.ts

// تعریف تایپ برای داده‌های صفحه
export type PageData = {
  selected?: string;
  faction?: "Horde" | "Alliance";
  softReserve?: string;
  showAdvanced?: boolean;
  characterNote?: boolean;
  itemClassRestriction?: boolean;
  allowDuplicate?: boolean;
};

// تابع شبیه‌سازی گرفتن داده‌ها
export async function pageDataByIdFn(args: { id: string }): Promise<PageData | null> {
  const saved = localStorage.getItem("pageData_" + args.id);
  return saved ? JSON.parse(saved) : null;
}

// تابع شبیه‌سازی ذخیره داده‌ها
export async function savePageDataFn(data: PageData): Promise<string> {
  const id = Date.now().toString();
  localStorage.setItem("pageData_" + id, JSON.stringify(data));
  return id;
}

// آبجکت api برای دسترسی ساده‌تر
export const api = {
  pageDataByIdFn,
  savePageDataFn,
};
