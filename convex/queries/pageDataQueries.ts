import { query } from "../_generated/server";

export const pageDataById = query({
  handler: async ({ db }, args: { id: string }) => {
    const all = await db.query("pageData").collect(); // همه داکیومنت‌ها
    return all.find(d => d._id.toString() === args.id) || null;
  },
});
