import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  pageData: defineTable({
    selected: v.string(),
    faction: v.union(v.literal("Horde"), v.literal("Alliance")),
    softReserve: v.number(),
    characterNote: v.boolean(),
    itemClassRestriction: v.boolean(),
    allowDuplicate: v.boolean(),
    showAdvanced: v.boolean(),
    createdAt: v.number(),
  }),
});
