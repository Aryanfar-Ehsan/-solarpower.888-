import { mutation } from "../_generated/server";

export const savePageData = mutation(
  async (
    { db },
    pageData: {
      selected: string;
      faction: "Horde" | "Alliance";
      softReserve: number;
      characterNote: boolean;
      itemClassRestriction: boolean;
      allowDuplicate: boolean;
      showAdvanced: boolean; // اضافه شد
    }
  ) => {
    // داده‌ها رو همراه createdAt ذخیره می‌کنیم
    const id = await db.insert("pageData", {
      ...pageData,
      createdAt: Date.now(),
    });
    return id;
  }
);
