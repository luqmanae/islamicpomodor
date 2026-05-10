'use client';
import { useEffect, useCallback } from 'react';
import { usePrayerStore } from '@/store/usePrayerStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { fetchPrayerTimes, getUserLocation, reverseGeocode, getNextPrayer } from '@/lib/prayerApi';

export function usePrayerTimes() {
  const { setPrayerTimes, setNextPrayer, setLocation, setLoading, setError, prayerTimes, nextPrayer, location } = usePrayerStore();
  const { app } = useSettingsStore();

  const updateNextPrayer = useCallback(() => {
    if (!prayerTimes) return;
    const next = getNextPrayer(prayerTimes);
    setNextPrayer(next);
  }, [prayerTimes, setNextPrayer]);

  const loadPrayerTimes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const pos = await getUserLocation();
      const { latitude: lat, longitude: lng } = pos.coords;
      const [times, city] = await Promise.all([
        fetchPrayerTimes(lat, lng, app.calculationMethod),
        reverseGeocode(lat, lng),
      ]);
      setLocation({ lat, lng, city });
      setPrayerTimes(times);
      setNextPrayer(getNextPrayer(times));
    } catch (err) {
      setError('Unable to get prayer times. Please allow location access.');
    } finally {
      setLoading(false);
    }
  }, [app.calculationMethod, setLoading, setError, setLocation, setPrayerTimes, setNextPrayer]);

  useEffect(() => {
    loadPrayerTimes();
  }, []);

  useEffect(() => {
    const interval = setInterval(updateNextPrayer, 60000);
    return () => clearInterval(interval);
  }, [updateNextPrayer]);

  return { prayerTimes, nextPrayer, location, loadPrayerTimes };
}
