import type { AppSettings } from "@/domain/types";
import type { SettingsRepository } from "@/data/repositories";
import { readObject, writeObject } from "./storage";

const KEY = "settings";
const DEFAULTS: AppSettings = { openingBalance: null };

export const localSettingsRepository: SettingsRepository = {
  async get() {
    return readObject(KEY, DEFAULTS);
  },
  async update(patch) {
    const next = { ...readObject(KEY, DEFAULTS), ...patch };
    writeObject(KEY, next);
    return next;
  },
};
