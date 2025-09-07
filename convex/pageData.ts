import { mutation } from "./_generated/server";

import { v } from "convex/values";

export const savePageData = mutation({
  args: {
    selected: v.string(),
    faction: v.union(v.literal("Horde"), v.literal("Alliance")),
    softReserve: v.number(),
    characterNote: v.boolean(),
    itemClassRestriction: v.boolean(),
    allowDuplicate: v.boolean(),
    showAdvanced: v.boolean(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("pageData", {
      ...args,
      createdAt: Date.now(),
    });
  },
});
