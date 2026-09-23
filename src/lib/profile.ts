import { useSyncExternalStore } from "react";

const STORAGE_KEY = "campusloop.profile.v1";

export interface StudentProfile {
  name: string;
  campus: string;
  email: string;
  phone: string;
  photo: string; // data URL, empty when not set
}

export const defaultProfile: StudentProfile = {
  name: "Anushka",
  campus: "Hostel B, Main Campus",
  email: "anushka@campus.edu",
  phone: "",
  photo: "",
};

let cache: StudentProfile = defaultProfile;
let cacheRaw: string | null = null;
const listeners = new Set<() => void>();

function read(): StudentProfile {
  if (typeof window === "undefined") return defaultProfile;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cache;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const parsed = raw ? JSON.parse(raw) : null;
    cache = parsed && typeof parsed === "object"
      ? { ...defaultProfile, ...(parsed as Partial<StudentProfile>) }
      : defaultProfile;
  } catch {
    cache = defaultProfile;
  }
  return cache;
}

export function saveProfile(next: StudentProfile) {
  cache = next;
  cacheRaw = JSON.stringify(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, cacheRaw);
  } catch {
    /* storage unavailable — keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProfile(): StudentProfile {
  return useSyncExternalStore(subscribe, read, () => defaultProfile);
}
