import type { WrappedData } from "@/types/wrapped";

interface CacheEntry {
  data: WrappedData;
  expiresAt: number;
}

const MAX_CACHE_SIZE = 200;
const CACHE_TTL_MS = 1000 * 60 * 60; // 1 hour

const cache = new Map<string, CacheEntry>();

export function getCachedWrapped(username: string): WrappedData | null {
  const key = username.toLowerCase();
  const entry = cache.get(key);
  if (!entry) return null;

  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }

  // Refresh LRU recency
  cache.delete(key);
  cache.set(key, entry);
  return entry.data;
}

export function setCachedWrapped(username: string, data: WrappedData): void {
  const key = username.toLowerCase();
  if (cache.size >= MAX_CACHE_SIZE) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey) cache.delete(oldestKey);
  }
  cache.set(key, {
    data,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
}
