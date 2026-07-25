import React from 'react';
import { MapPin, Wind, Clock, ArrowUp, ArrowDown, Droplets } from 'lucide-react';
import { WeatherData, TempUnit, WindUnit } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherCodes';
import { formatTemp, formatWindSpeed, formatPrecipitation } from '../utils/unitConversions';

interface CurrentWeatherCardProps {
  weatherData: WeatherData;
  tempUnit: TempUnit;
  windUnit: WindUnit;
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  weatherData,
  tempUnit,
  windUnit,
  onRefresh,
  isRefreshing,
}) => {
  const { current, daily, locationName, country, admin1, lastUpdated } = weatherData;
  const weatherInfo = getWeatherInfo(current.weathercode, current.is_day);
  const IconComponent = weatherInfo.IconComponent;

  const todayForecast = daily && daily.length > 0 ? daily[0] : null;

  return (
    <div className="relative overflow-hidden bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md transition-all duration-300">
      {/* Decorative Gradient Background Glow */}
      <div
        className={`absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br ${weatherInfo.bgClass} blur-3xl opacity-50 pointer-events-none`}
      />

      <div className="relative z-10 space-y-6">
        {/* Header: Location & Last Updated */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/60 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <MapPin className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {locationName}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                {[admin1, country].filter(Boolean).join(', ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 self-start sm:self-auto">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Updated: <strong className="text-slate-200">{lastUpdated}</strong></span>
          </div>
        </div>

        {/* Main Body: Weather Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Temperature & Icon */}
          <div className="flex items-center justify-between sm:justify-start gap-6">
            <div className="flex flex-col">
              <div className="flex items-baseline">
                <span className="text-6xl sm:text-7xl font-extrabold text-white tracking-tighter">
                  {formatTemp(current.temperature, tempUnit)}
                </span>
              </div>
              <span className={`mt-1 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${weatherInfo.badgeBg} max-w-max`}>
                {weatherInfo.description}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-700/40 shadow-inner flex items-center justify-center">
              <IconComponent className={`w-16 h-16 sm:w-20 sm:h-20 ${weatherInfo.textClass} drop-shadow-md`} />
            </div>
          </div>

          {/* Side Weather Indicators Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {/* Today's Temperature High / Low */}
            {todayForecast && (
              <div className="p-3.5 rounded-2xl bg-slate-900/50 border border-slate-700/60 flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                  <ArrowUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Day Range</div>
                  <div className="text-sm font-semibold text-white flex items-center gap-1.5 mt-0.5">
                    <span className="text-amber-400">{formatTemp(todayForecast.temperature_2m_max, tempUnit)}</span>
                    <span className="text-slate-500">/</span>
                    <span className="text-sky-400">{formatTemp(todayForecast.temperature_2m_min, tempUnit)}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Wind Speed */}
            <div className="p-3.5 rounded-2xl bg-slate-900/50 border border-slate-700/60 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Wind className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-slate-400 font-medium">Wind Speed</div>
                <div className="text-sm font-semibold text-white mt-0.5">
                  {formatWindSpeed(current.windspeed, windUnit)}
                </div>
              </div>
            </div>

            {/* Today's Precipitation */}
            {todayForecast && (
              <div className="p-3.5 rounded-2xl bg-slate-900/50 border border-slate-700/60 flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                  <Droplets className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Precipitation</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    {formatPrecipitation(todayForecast.precipitation_sum, tempUnit)}
                  </div>
                </div>
              </div>
            )}

            {/* Max Wind Gusts */}
            {todayForecast && (
              <div className="p-3.5 rounded-2xl bg-slate-900/50 border border-slate-700/60 flex items-center gap-3">
                <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
                  <Wind className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Max Wind</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    {formatWindSpeed(todayForecast.windspeed_10m_max, windUnit)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
