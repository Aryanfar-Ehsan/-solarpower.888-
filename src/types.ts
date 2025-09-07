// src/types.ts
export interface PageData {
  selected: string;
  faction: "Horde" | "Alliance";
  softReserve: number;
  characterNote: boolean;
  itemClassRestriction: boolean;
  allowDuplicate: boolean;
  showAdvanced: boolean;
}
