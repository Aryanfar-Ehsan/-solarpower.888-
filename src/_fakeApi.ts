// src/_fakeApi.ts
// src/_fakeApi.ts
export async function pageDataByIdFn(args: { id: string }) {
  const saved = localStorage.getItem("pageData_" + args.id);
  return saved ? JSON.parse(saved) : null;
}

// تابع شبیه‌سازی savePageData
export async function savePageDataFn(data: any) {
  // تولید یک id ساده برای ذخیره
  const id = Date.now().toString();
  localStorage.setItem("pageData_" + id, JSON.stringify(data));
  return id; // id ذخیره شده را برمی‌گرداند
}
