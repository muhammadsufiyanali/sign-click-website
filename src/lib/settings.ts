import { cache } from "react";
import { prisma } from "./db";
import { SETTING_DEFAULTS, type Settings } from "./settings-schema";

export const getSettings = cache(async (): Promise<Settings> => {
  try {
    const rows = await prisma.setting.findMany();
    const s: Settings = { ...SETTING_DEFAULTS };
    for (const r of rows) s[r.key] = r.value;
    return s;
  } catch (e) {
    console.error("getSettings failed, using defaults", e);
    return { ...SETTING_DEFAULTS };
  }
});
