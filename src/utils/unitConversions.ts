import { TempUnit, WindUnit } from '../types/weather';

export function convertTemp(tempC: number, unit: TempUnit): number {
  if (unit === 'F') {
    return Math.round((tempC * 9) / 5 + 32);
  }
  return Math.round(tempC);
}

export function formatTemp(tempC: number, unit: TempUnit): string {
  const val = convertTemp(tempC, unit);
  return `${val}°${unit}`;
}

export function convertWindSpeed(speedKmh: number, unit: WindUnit): number {
  if (unit === 'mph') {
    return Math.round(speedKmh * 0.621371);
  }
  if (unit === 'ms') {
    return Math.round((speedKmh / 3.6) * 10) / 10;
  }
  return Math.round(speedKmh);
}

export function formatWindSpeed(speedKmh: number, unit: WindUnit): string {
  const val = convertWindSpeed(speedKmh, unit);
  const labels: Record<WindUnit, string> = {
    kmh: 'km/h',
    mph: 'mph',
    ms: 'm/s',
  };
  return `${val} ${labels[unit]}`;
}

export function formatPrecipitation(mm: number, tempUnit: TempUnit): string {
  if (mm <= 0) return '0 mm';
  if (tempUnit === 'F') {
    const inches = (mm * 0.0393701).toFixed(2);
    return `${inches} in`;
  }
  return `${mm.toFixed(1)} mm`;
}

export function formatDate(dateString: string): { dayName: string; formattedDate: string; isToday: boolean } {
  const date = new Date(dateString + 'T00:00:00');
  const today = new Date();
  const isToday =
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate();

  const dayName = isToday
    ? 'Today'
    : date.toLocaleDateString('en-US', { weekday: 'short' });

  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return { dayName, formattedDate, isToday };
}
