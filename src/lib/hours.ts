import { SITE_CONFIG } from '../data/site';
import type { ShowroomStatus } from '../types';

function getAgraNow(date: Date = new Date()): { dayIndex: number; decimalHour: number } {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '10';
    const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '0';

    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const dayIndex = dayMap[weekdayStr] ?? date.getDay();
    const hour = Number.parseInt(hourStr, 10) % 24;
    const minute = Number.parseInt(minuteStr, 10);
    return {
      dayIndex,
      decimalHour: hour + minute / 60,
    };
  } catch {
    return {
      dayIndex: date.getDay(),
      decimalHour: date.getHours() + date.getMinutes() / 60,
    };
  }
}

export function getShowroomStatus(now: Date = new Date()): ShowroomStatus {
  const { dayIndex, decimalHour } = getAgraNow(now);
  const today =
    SITE_CONFIG.hoursSchedule.find((d) => d.dayIndex === dayIndex) ??
    SITE_CONFIG.hoursSchedule[0];

  if (today.openHour === null || today.closeHour === null) {
    return {
      isOpen: false,
      label: 'Closed today',
      todayHours: 'Sunday · Closed',
      nextChangeText: 'Opens Monday at 10:00 AM',
    };
  }

  if (decimalHour >= today.openHour && decimalHour < today.closeHour) {
    return {
      isOpen: true,
      label: 'Open now',
      todayHours: `${today.shortDay} ${today.display}`,
      nextChangeText: 'Closes at 7:00 PM',
    };
  }

  if (decimalHour < today.openHour) {
    return {
      isOpen: false,
      label: 'Opens at 10:00 AM',
      todayHours: `${today.shortDay} ${today.display}`,
      nextChangeText: 'Showroom & service desk open 10:00 AM',
    };
  }

  const nextDayText =
    dayIndex === 6 ? 'Opens Monday at 10:00 AM' : 'Opens tomorrow at 10:00 AM';
  return {
    isOpen: false,
    label: 'Closed now',
    todayHours: `${today.shortDay} ${today.display}`,
    nextChangeText: nextDayText,
  };
}

export function isSundayDateString(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return false;
  const local = new Date(y, m - 1, d);
  return local.getDay() === 0;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
