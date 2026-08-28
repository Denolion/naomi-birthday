import { useMemo } from 'react';
import { siteConfig } from '@/config/siteConfig';

export interface BirthdayInfo {
  age: number;
  isBirthdayToday: boolean;
  nextBirthday: Date;
  daysUntilNext: number;
  hoursUntilNext: number;
  minutesUntilNext: number;
  secondsUntilNext: number;
}

function calcBirthday(now: Date): BirthdayInfo {
  const birthISO = siteConfig.celebrant.birthday;
  const [yearStr, monthStr, dayStr] = birthISO.split('-');
  const birthYear = parseInt(yearStr, 10);
  const birthMonth = parseInt(monthStr, 10); // 1-based
  const birthDay = parseInt(dayStr, 10);

  const isBirthdayToday =
    now.getMonth() === birthMonth - 1 && now.getDate() === birthDay;

  let age = now.getFullYear() - birthYear;
  // Not yet had birthday this year? subtract 1
  if (
    now.getMonth() < birthMonth - 1 ||
    (now.getMonth() === birthMonth - 1 && now.getDate() < birthDay)
  ) {
    age -= 1;
  }

  // Next birthday date
  let nextBirthday = new Date(now.getFullYear(), birthMonth - 1, birthDay, 0, 0, 0);
  if (nextBirthday.getTime() <= now.getTime() && !isBirthdayToday) {
    nextBirthday = new Date(now.getFullYear() + 1, birthMonth - 1, birthDay, 0, 0, 0);
  }
  if (isBirthdayToday) {
    // If today is the birthday, "next" is next year
    nextBirthday = new Date(now.getFullYear() + 1, birthMonth - 1, birthDay, 0, 0, 0);
  }

  const diffMs = Math.max(0, nextBirthday.getTime() - now.getTime());
  const daysUntilNext = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hoursUntilNext = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutesUntilNext = Math.floor((diffMs / (1000 * 60)) % 60);
  const secondsUntilNext = Math.floor((diffMs / 1000) % 60);

  return {
    age,
    isBirthdayToday,
    nextBirthday,
    daysUntilNext,
    hoursUntilNext,
    minutesUntilNext,
    secondsUntilNext,
  };
}

export function useBirthday(now: Date = new Date()): BirthdayInfo {
  return useMemo(() => calcBirthday(now), [now]);
}
