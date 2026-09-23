import { useSyncExternalStore } from "react";
import { items as demoItems, type CampusItem } from "./items";

const STORAGE_KEY = "campusloop.listings.v1";

export interface UserListing extends CampusItem {
  createdAt: number;
}

let cache: UserListing[] = [];
let cacheRaw: string | null = null;
const listeners = new Set<() => void>();

function read(): UserListing[] {
  if (typeof window === "undefined") return [];
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cache;
  }
  if (raw === cacheRaw) return cache;
  cacheRaw = raw;
  try {
    const parsed = raw ? JSON.parse(raw) : [];
    cache = Array.isArray(parsed) ? (parsed as UserListing[]) : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(next: UserListing[]) {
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

const EMPTY: UserListing[] = [];

export function useUserListings(): UserListing[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

/** Demo items plus everything the student has listed (newest first). */
export function useAllItems(): CampusItem[] {
  const mine = useUserListings();
  return [...mine, ...demoItems];
}

const palette = [
  "bg-sky-100",
  "bg-rose-100",
  "bg-amber-100",
  "bg-emerald-100",
  "bg-violet-100",
  "bg-lime-100",
  "bg-orange-100",
  "bg-cyan-100",
];

export function addListing(input: {
  name: string;
  category: string;
  status: "Borrow" | "Lend";
  duration: string;
  location: string;
  description: string;
  image?: string;
}): UserListing {
  const current = read();
  const listing: UserListing = {
    id: `mine-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name,
    category: input.category,
    status: input.status,
    duration: input.duration,
    location: input.location,
    description: input.description || "No extra details added yet.",
    ...(input.image ? { image: input.image } : {}),
    color: palette[current.length % palette.length] ?? "bg-sky-100",
    owner: "You",
    createdAt: Date.now(),
  };
  write([listing, ...current]);
  return listing;
}

export function removeListing(id: string) {
  write(read().filter((l) => l.id !== id));
}
