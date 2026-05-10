import type { PrayerTimes, PrayerTime } from '@/types';
import { prayerArabicNames } from './islamicContent';
import { minutesUntil } from './utils';

const ALADHAN_BASE = 'https://api.aladhan.com/v1';

export async function fetchPrayerTimes(
  lat: number,
  lng: number,
  method = 2
): Promise<PrayerTimes> {
  const today = new Date();
  const dateStr = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
  const url = `${ALADHAN_BASE}/timings/${dateStr}?latitude=${lat}&longitude=${lng}&method=${method}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch prayer times');
  const data = await res.json();
  const timings = data.data.timings;

  const makePrayer = (name: string, key: string): PrayerTime => {
    const time = timings[key] as string;
    const [hours, minutes] = time.split(':').map(Number);
    const ts = new Date();
    ts.setHours(hours, minutes, 0, 0);
    return {
      name,
      arabicName: prayerArabicNames[name.toLowerCase()] ?? name,
      time: time.slice(0, 5),
      timestamp: ts.getTime(),
    };
  };

  return {
    fajr: makePrayer('Fajr', 'Fajr'),
    sunrise: makePrayer('Sunrise', 'Sunrise'),
    dhuhr: makePrayer('Dhuhr', 'Dhuhr'),
    asr: makePrayer('Asr', 'Asr'),
    maghrib: makePrayer('Maghrib', 'Maghrib'),
    isha: makePrayer('Isha', 'Isha'),
    date: dateStr,
  };
}

export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { 'Accept-Language': 'en' } }
    );
    if (!res.ok) return '';
    const data = await res.json();
    return data.address?.city || data.address?.town || data.address?.village || data.address?.country || '';
  } catch {
    return '';
  }
}

export function getNextPrayer(
  times: PrayerTimes
): { name: string; arabicName: string; minutesUntil: number } | null {
  const prayers = [times.fajr, times.dhuhr, times.asr, times.maghrib, times.isha];
  for (const prayer of prayers) {
    const mins = minutesUntil(prayer.time);
    if (mins >= 0) {
      return { name: prayer.name, arabicName: prayer.arabicName, minutesUntil: mins };
    }
  }
  return null;
}

export function getUserLocation(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      timeout: 10000,
      maximumAge: 3600000,
    });
  });
}
