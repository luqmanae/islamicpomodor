import type { PrayerTimes, PrayerTime } from '@/types';
import { prayerArabicNames } from './islamicContent';
import { minutesUntil } from './utils';

const BASE = 'https://api.aladhan.com/v1';

export async function fetchPrayerTimes(lat: number, lng: number, method = 2): Promise<PrayerTimes> {
  const d = new Date();
  const dateStr = `${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}`;

  const res = await fetch(
    `${BASE}/timings/${dateStr}?latitude=${lat}&longitude=${lng}&method=${method}`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error(`Prayer API error: ${res.status}`);

  const json = await res.json();
  const timings = json.data?.timings as Record<string, string>;
  if (!timings) throw new Error('Invalid prayer API response');

  const makePrayer = (displayName: string, key: string): PrayerTime => {
    const raw = timings[key] ?? '00:00';
    const time = raw.slice(0, 5); // strip timezone suffix like "(+03)"
    const [h, m] = time.split(':').map(Number);
    const ts = new Date();
    ts.setHours(h, m, 0, 0);
    return {
      name: displayName,
      arabicName: prayerArabicNames[displayName.toLowerCase()] ?? displayName,
      time,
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
      { headers: { 'Accept-Language': 'en', 'User-Agent': 'FocusBarakah/1.0' } }
    );
    if (!res.ok) return '';
    const data = await res.json();
    return (
      data.address?.city ||
      data.address?.town ||
      data.address?.village ||
      data.address?.county ||
      data.address?.country ||
      ''
    );
  } catch {
    return '';
  }
}

export function getNextPrayer(
  times: PrayerTimes
): { name: string; arabicName: string; minutesUntil: number } | null {
  const prayers = [times.fajr, times.dhuhr, times.asr, times.maghrib, times.isha];
  for (const p of prayers) {
    const mins = minutesUntil(p.time);
    if (mins >= 0) return { name: p.name, arabicName: p.arabicName, minutesUntil: mins };
  }
  return null;
}
