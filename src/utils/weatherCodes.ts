import React from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Snowflake,
  CloudRainWind,
  LucideProps,
} from 'lucide-react';

export interface WeatherCodeInfo {
  code: number;
  description: string;
  isRain: boolean;
  isSnow: boolean;
  isThunder: boolean;
  isExtreme: boolean;
  IconComponent: React.FC<LucideProps>;
  bgClass: string;
  textClass: string;
  badgeBg: string;
}

export function getWeatherInfo(code: number, isDay: number = 1): WeatherCodeInfo {
  switch (code) {
    case 0:
      return {
        code,
        description: 'Clear sky',
        isRain: false,
        isSnow: false,
        isThunder: false,
        isExtreme: false,
        IconComponent: Sun,
        bgClass: 'from-amber-500/10 via-amber-400/5 to-transparent',
        textClass: 'text-amber-500',
        badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
      };
    case 1:
      return {
        code,
        description: 'Mainly clear',
        isRain: false,
        isSnow: false,
        isThunder: false,
        isExtreme: false,
        IconComponent: CloudSun,
        bgClass: 'from-sky-500/10 via-amber-400/5 to-transparent',
        textClass: 'text-sky-500',
        badgeBg: 'bg-sky-100 text-sky-800 border-sky-200',
      };
    case 2:
      return {
        code,
        description: 'Partly cloudy',
        isRain: false,
        isSnow: false,
        isThunder: false,
        isExtreme: false,
        IconComponent: CloudSun,
        bgClass: 'from-blue-500/10 via-slate-400/5 to-transparent',
        textClass: 'text-blue-500',
        badgeBg: 'bg-blue-100 text-blue-800 border-blue-200',
      };
    case 3:
      return {
        code,
        description: 'Overcast',
        isRain: false,
        isSnow: false,
        isThunder: false,
        isExtreme: false,
        IconComponent: Cloud,
        bgClass: 'from-slate-500/10 via-gray-400/5 to-transparent',
        textClass: 'text-slate-600',
        badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
      };
    case 45:
    case 48:
      return {
        code,
        description: code === 45 ? 'Foggy' : 'Freezing fog',
        isRain: false,
        isSnow: false,
        isThunder: false,
        isExtreme: false,
        IconComponent: CloudFog,
        bgClass: 'from-slate-400/10 via-zinc-400/5 to-transparent',
        textClass: 'text-slate-500',
        badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
      };
    case 51:
    case 53:
    case 55:
      return {
        code,
        description:
          code === 51
            ? 'Light drizzle'
            : code === 53
            ? 'Moderate drizzle'
            : 'Dense drizzle',
        isRain: true,
        isSnow: false,
        isThunder: false,
        isExtreme: false,
        IconComponent: CloudDrizzle,
        bgClass: 'from-teal-500/10 via-sky-400/5 to-transparent',
        textClass: 'text-teal-600',
        badgeBg: 'bg-teal-100 text-teal-800 border-teal-200',
      };
    case 56:
    case 57:
      return {
        code,
        description: 'Freezing drizzle',
        isRain: true,
        isSnow: true,
        isThunder: false,
        isExtreme: false,
        IconComponent: CloudDrizzle,
        bgClass: 'from-cyan-500/10 via-blue-400/5 to-transparent',
        textClass: 'text-cyan-600',
        badgeBg: 'bg-cyan-100 text-cyan-800 border-cyan-200',
      };
    case 61:
    case 63:
    case 65:
      return {
        code,
        description:
          code === 61
            ? 'Slight rain'
            : code === 63
            ? 'Moderate rain'
            : 'Heavy rain',
        isRain: true,
        isSnow: false,
        isThunder: false,
        isExtreme: code === 65,
        IconComponent: CloudRain,
        bgClass: 'from-blue-600/10 via-indigo-400/5 to-transparent',
        textClass: 'text-blue-600',
        badgeBg: 'bg-blue-100 text-blue-800 border-blue-200',
      };
    case 66:
    case 67:
      return {
        code,
        description: 'Freezing rain',
        isRain: true,
        isSnow: true,
        isThunder: false,
        isExtreme: true,
        IconComponent: CloudRain,
        bgClass: 'from-indigo-500/10 via-cyan-400/5 to-transparent',
        textClass: 'text-indigo-600',
        badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      };
    case 71:
    case 73:
    case 75:
      return {
        code,
        description:
          code === 71
            ? 'Slight snow'
            : code === 73
            ? 'Moderate snow'
            : 'Heavy snow',
        isRain: false,
        isSnow: true,
        isThunder: false,
        isExtreme: code === 75,
        IconComponent: CloudSnow,
        bgClass: 'from-sky-400/10 via-blue-300/5 to-transparent',
        textClass: 'text-sky-600',
        badgeBg: 'bg-sky-100 text-sky-800 border-sky-200',
      };
    case 77:
      return {
        code,
        description: 'Snow grains',
        isRain: false,
        isSnow: true,
        isThunder: false,
        isExtreme: false,
        IconComponent: Snowflake,
        bgClass: 'from-indigo-400/10 via-slate-300/5 to-transparent',
        textClass: 'text-indigo-500',
        badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      };
    case 80:
    case 81:
    case 82:
      return {
        code,
        description:
          code === 80
            ? 'Rain showers'
            : code === 81
            ? 'Moderate rain showers'
            : 'Violent rain showers',
        isRain: true,
        isSnow: false,
        isThunder: false,
        isExtreme: code === 82,
        IconComponent: CloudRainWind,
        bgClass: 'from-blue-600/10 via-sky-500/5 to-transparent',
        textClass: 'text-blue-700',
        badgeBg: 'bg-blue-100 text-blue-800 border-blue-200',
      };
    case 85:
    case 86:
      return {
        code,
        description: code === 85 ? 'Snow showers' : 'Heavy snow showers',
        isRain: false,
        isSnow: true,
        isThunder: false,
        isExtreme: code === 86,
        IconComponent: CloudSnow,
        bgClass: 'from-sky-500/10 via-indigo-400/5 to-transparent',
        textClass: 'text-sky-700',
        badgeBg: 'bg-sky-100 text-sky-800 border-sky-200',
      };
    case 95:
      return {
        code,
        description: 'Thunderstorm',
        isRain: true,
        isSnow: false,
        isThunder: true,
        isExtreme: true,
        IconComponent: CloudLightning,
        bgClass: 'from-purple-600/10 via-amber-500/5 to-transparent',
        textClass: 'text-purple-600',
        badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
      };
    case 96:
    case 99:
      return {
        code,
        description: 'Thunderstorm with hail',
        isRain: true,
        isSnow: false,
        isThunder: true,
        isExtreme: true,
        IconComponent: CloudLightning,
        bgClass: 'from-violet-700/10 via-rose-500/5 to-transparent',
        textClass: 'text-violet-700',
        badgeBg: 'bg-violet-100 text-violet-800 border-violet-200',
      };
    default:
      return {
        code,
        description: 'Variable weather',
        isRain: false,
        isSnow: false,
        isThunder: false,
        isExtreme: false,
        IconComponent: isDay ? CloudSun : Cloud,
        bgClass: 'from-slate-500/10 via-slate-400/5 to-transparent',
        textClass: 'text-slate-600',
        badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
      };
  }
}
