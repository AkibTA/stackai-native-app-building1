export type TempUnit = 'C' | 'F';
export type WindUnit = 'kmh' | 'mph' | 'ms';

export interface GeoLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  feature_code?: string;
  country_code?: string;
  country?: string;
  admin1?: string;
  timezone?: string;
}

export interface CurrentWeather {
  temperature: number;
  windspeed: number;
  winddirection: number;
  weathercode: number;
  is_day: number;
  time: string;
}

export interface DailyForecast {
  time: string; // "YYYY-MM-DD"
  weathercode: number;
  temperature_2m_max: number;
  temperature_2m_min: number;
  precipitation_sum: number;
  windspeed_10m_max: number;
}

export interface WeatherData {
  latitude: number;
  longitude: number;
  elevation?: number;
  timezone: string;
  locationName: string;
  country?: string;
  admin1?: string;
  current: CurrentWeather;
  daily: DailyForecast[];
  lastUpdated: string; // ISO string or human formatted
}

export interface PlanningRecommendation {
  id: string;
  category: 'umbrella' | 'clothing' | 'outdoor' | 'wind' | 'sun' | 'general';
  title: string;
  description: string;
  iconName: 'Umbrella' | 'Shirt' | 'Sun' | 'Wind' | 'Sparkles' | 'AlertTriangle' | 'Snowflake';
  type: 'warning' | 'info' | 'success' | 'alert';
}

export interface WeatherCodeDetail {
  code: number;
  description: string;
  iconName: string;
  themeGradient: string;
}
