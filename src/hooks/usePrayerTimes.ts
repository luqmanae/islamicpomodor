'use client';
import { useEffect, useRef, useCallback } from 'react';
import { usePrayerStore } from '@/store/usePrayerStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { fetchPrayerTimes, reverseGeocode, getNextPrayer } from '@/lib/prayerApi';
import { minutesUntil } from '@/lib/utils';

const CACHE_KEY = 'fb-prayer-cache';

interface PrayerCache {
  lat: number;
  lng: number;
  date: string;
  city: string;
  times: Record<string, { name: string; arabicName: string; time: string; timestamp: number }>;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function loadCache(): PrayerCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw) as PrayerCache;
    // Invalidate if stale date
    if (cached.date !== todayStr()) return null;
    return cached;
  } catch {
    return null;
  }
}

function saveCache(cache: PrayerCache) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch {}
}

export function usePrayerTimes() {
  const store = usePrayerStore();
  const { app } = useSettingsStore();
  const loadedRef = useRef(false);

  const updateNext = useCallback(() => {
    const times = usePrayerStore.getState().prayerTimes;
    if (!times) return;
    const next = getNextPrayer(times);
    store.setNextPrayer(next);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const load = useCallback(async () => {
    if (store.loading) return;

    // Try cache first for instant load
    const cached = loadCache();
    if (cached) {
      // Reconstruct PrayerTimes from cache
      const { lat, lng, city, times } = cached;
      store.setLocation({ lat, lng, city });
      // @ts-expect-error reconstructing from plain object
      store.setPrayerTimes(times);
      store.setNextPrayer(getNextPrayer(times as any)); // eslint-disable-line @typescript-eslint/no-explicit-any
    }

    store.setLoading(true);
    store.setError(null);

    try {
      // Get geolocation
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error('Geolocation not supported by this browser'));
          return;
        }
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 12000,
          maximumAge: 3600000, // reuse position up to 1h
        });
      });

      const { latitude: lat, longitude: lng } = pos.coords;

      // Fetch prayer times + city in parallel
      const [times, city] = await Promise.all([
        fetchPrayerTimes(lat, lng, app.calculationMethod),
        reverseGeocode(lat, lng),
      ]);

      store.setLocation({ lat, lng, city });
      store.setPrayerTimes(times);
      store.setNextPrayer(getNextPrayer(times));

      // Cache for today
      saveCache({ lat, lng, city, date: todayStr(), times: times as unknown as PrayerCache['times'] });
    } catch (err) {
      const msg = err instanceof GeolocationPositionError
        ? err.code === 1
          ? 'Location access denied. Tap to allow location.'
          : 'Could not get your location. Please check settings.'
        : 'Failed to load prayer times.';
      store.setError(msg);
    } finally {
      store.setLoading(false);
    }
  }, [app.calculationMethod]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;
    load();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Update "next prayer" countdown every minute
  useEffect(() => {
    const id = setInterval(updateNext, 60_000);
    return () => clearInterval(id);
  }, [updateNext]);

  return { loadPrayerTimes: load };
}
