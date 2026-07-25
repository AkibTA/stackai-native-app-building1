import { CurrentWeather, DailyForecast, PlanningRecommendation } from '../types/weather';
import { getWeatherInfo } from './weatherCodes';

export function generateRecommendations(
  current: CurrentWeather,
  todayForecast?: DailyForecast
): PlanningRecommendation[] {
  const recommendations: PlanningRecommendation[] = [];

  const maxTemp = todayForecast ? todayForecast.temperature_2m_max : current.temperature;
  const minTemp = todayForecast ? todayForecast.temperature_2m_min : current.temperature - 5;
  const precip = todayForecast ? todayForecast.precipitation_sum : 0;
  const maxWind = todayForecast ? Math.max(todayForecast.windspeed_10m_max, current.windspeed) : current.windspeed;
  const weatherCode = current.weathercode || (todayForecast ? todayForecast.weathercode : 0);
  const info = getWeatherInfo(weatherCode, current.is_day);

  // Rule 1: Thunderstorm / Extreme Safety
  if (info.isThunder || info.isExtreme) {
    recommendations.push({
      id: 'thunderstorm-safety',
      category: 'general',
      title: 'Thunderstorm Warning',
      description: 'Plan indoor activities during storm hours to stay safe from lightning and intense wind.',
      iconName: 'AlertTriangle',
      type: 'alert',
    });
  }

  // Rule 2: Rain & Umbrella
  if (precip > 0.5 || info.isRain) {
    recommendations.push({
      id: 'rain-umbrella',
      category: 'umbrella',
      title: 'Carry an Umbrella',
      description: `Rain expected today (${precip > 0 ? precip.toFixed(1) + ' mm' : 'showers'}). Pack a waterproof coat or umbrella.`,
      iconName: 'Umbrella',
      type: precip > 5 ? 'warning' : 'info',
    });
  }

  // Rule 3: Snow / Ice
  if (info.isSnow || minTemp <= 0) {
    recommendations.push({
      id: 'snow-ice',
      category: 'clothing',
      title: 'Icy / Cold Conditions',
      description: 'Watch for slippery footpaths or roads. Wear insulated boots, gloves, and a winter hat.',
      iconName: 'Snowflake',
      type: 'warning',
    });
  } else if (maxTemp < 10) {
    // Rule 4: Cold Dressing
    recommendations.push({
      id: 'cold-dress',
      category: 'clothing',
      title: 'Dress Warmly',
      description: `Temperatures peak at only ${Math.round(maxTemp)}°C. Wear insulating layers and a warm outer coat.`,
      iconName: 'Shirt',
      type: 'info',
    });
  } else if (maxTemp >= 28) {
    // Rule 5: Heat & Hydration
    recommendations.push({
      id: 'heat-hydration',
      category: 'sun',
      title: 'Stay Hydrated & Cool',
      description: `High temp of ${Math.round(maxTemp)}°C expected. Drink plenty of water and wear breathable clothing.`,
      iconName: 'Sun',
      type: 'warning',
    });
  }

  // Rule 6: Wind Advice
  if (maxWind >= 25) {
    recommendations.push({
      id: 'wind-safety',
      category: 'wind',
      title: 'Windy Conditions',
      description: `Wind gusts reaching up to ${Math.round(maxWind)} km/h. Secure loose outdoor items and hold onto light objects.`,
      iconName: 'Wind',
      type: maxWind > 40 ? 'warning' : 'info',
    });
  }

  // Rule 7: Diurnal Fluctuation
  if ((maxTemp - minTemp) >= 10 && recommendations.length < 3) {
    recommendations.push({
      id: 'temp-range',
      category: 'clothing',
      title: 'Variable Temperature',
      description: `Temperature spans from ${Math.round(minTemp)}°C to ${Math.round(maxTemp)}°C. Bring a sweater for early/late hours.`,
      iconName: 'Shirt',
      type: 'info',
    });
  }

  // Rule 8: Ideal Outdoor Day (fallback if recommendations count < 1)
  if (recommendations.length === 0) {
    recommendations.push({
      id: 'ideal-outdoor',
      category: 'outdoor',
      title: 'Pleasant Outdoor Weather',
      description: 'Comfortable conditions today! Great opportunity for walking, jogging, or outdoor leisure.',
      iconName: 'Sparkles',
      type: 'success',
    });
  }

  // Ensure we cap recommendations at 1-3 items
  return recommendations.slice(0, 3);
}
