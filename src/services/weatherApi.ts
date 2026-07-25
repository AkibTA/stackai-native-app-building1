import { GeoLocation, WeatherData, DailyForecast } from '../types/weather';

export class WeatherApiError extends Error {
  constructor(message: string, public isNotFound: boolean = false) {
    super(message);
    this.name = 'WeatherApiError';
  }
}

/**
 * Searches for cities using Open-Meteo Geocoding API
 */
export async function searchCities(query: string): Promise<GeoLocation[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      trimmed
    )}&count=6&language=en&format=json`;

    const res = await fetch(url);
    if (!res.ok) {
      throw new WeatherApiError(`Geocoding service HTTP error: ${res.status}`);
    }

    const data = await res.json();
    if (!data.results || !Array.isArray(data.results) || data.results.length === 0) {
      return [];
    }

    return data.results.map((item: any) => ({
      id: item.id,
      name: item.name,
      latitude: item.latitude,
      longitude: item.longitude,
      elevation: item.elevation,
      country_code: item.country_code,
      country: item.country,
      admin1: item.admin1,
      timezone: item.timezone,
    }));
  } catch (err: any) {
    if (err instanceof WeatherApiError) throw err;
    throw new WeatherApiError(
      'Unable to connect to the geocoding service. Please check your network connection.'
    );
  }
}

/**
 * Fetches 7-day weather forecast using Open-Meteo Forecast API
 */
export async function fetchWeatherForLocation(
  location: GeoLocation | { latitude: number; longitude: number; name: string; country?: string; admin1?: string }
): Promise<WeatherData> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max&timezone=auto`;

    const res = await fetch(url);
    if (!res.ok) {
      throw new WeatherApiError(`Weather service returned HTTP error ${res.status}`);
    }

    const data = await res.json();

    if (!data.current_weather) {
      throw new WeatherApiError('Weather data is missing current weather details.');
    }

    // Format daily forecast array
    const dailyForecasts: DailyForecast[] = [];
    if (data.daily && Array.isArray(data.daily.time)) {
      for (let i = 0; i < data.daily.time.length; i++) {
        dailyForecasts.push({
          time: data.daily.time[i],
          weathercode: data.daily.weathercode?.[i] ?? 0,
          temperature_2m_max: data.daily.temperature_2m_max?.[i] ?? 0,
          temperature_2m_min: data.daily.temperature_2m_min?.[i] ?? 0,
          precipitation_sum: data.daily.precipitation_sum?.[i] ?? 0,
          windspeed_10m_max: data.daily.windspeed_10m_max?.[i] ?? 0,
        });
      }
    }

    const now = new Date();
    const formattedLastUpdated = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
    });

    return {
      latitude: data.latitude,
      longitude: data.longitude,
      elevation: data.elevation,
      timezone: data.timezone || 'UTC',
      locationName: location.name,
      country: location.country,
      admin1: location.admin1,
      current: {
        temperature: data.current_weather.temperature,
        windspeed: data.current_weather.windspeed,
        winddirection: data.current_weather.winddirection,
        weathercode: data.current_weather.weathercode,
        is_day: data.current_weather.is_day ?? 1,
        time: data.current_weather.time,
      },
      daily: dailyForecasts,
      lastUpdated: formattedLastUpdated,
    };
  } catch (err: any) {
    if (err instanceof WeatherApiError) throw err;
    throw new WeatherApiError(
      'Unable to retrieve weather data from Open-Meteo. Please try again in a few moments.'
    );
  }
}
