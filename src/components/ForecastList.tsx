import React from 'react';
import { Calendar, Droplets, Wind } from 'lucide-react';
import { DailyForecast, TempUnit } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherCodes';
import { formatDate, formatTemp, formatPrecipitation } from '../utils/unitConversions';

interface ForecastListProps {
  daily: DailyForecast[];
  tempUnit: TempUnit;
}

export const ForecastList: React.FC<ForecastListProps> = ({ daily, tempUnit }) => {
  if (!daily || daily.length === 0) return null;

  // Calculate week min and max to render relative temperature bars
  const weekMin = Math.min(...daily.map((d) => d.temperature_2m_min));
  const weekMax = Math.max(...daily.map((d) => d.temperature_2m_max));
  const tempRange = weekMax - weekMin || 1;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-200">
          <Calendar className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-bold text-white tracking-tight">
            7-Day Forecast
          </h3>
        </div>
        <span className="text-xs text-slate-400">
          High / Low & Precipitation
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {daily.map((dayData, index) => {
          const { dayName, formattedDate, isToday } = formatDate(dayData.time);
          const weatherInfo = getWeatherInfo(dayData.weathercode);
          const Icon = weatherInfo.IconComponent;

          // Calculate percentage width and left offset for relative bar
          const leftPercent = Math.max(
            0,
            Math.min(100, ((dayData.temperature_2m_min - weekMin) / tempRange) * 100)
          );
          const widthPercent = Math.max(
            15,
            Math.min(
              100 - leftPercent,
              ((dayData.temperature_2m_max - dayData.temperature_2m_min) / tempRange) * 100
            )
          );

          return (
            <div
              key={dayData.time || index}
              className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between space-y-3 ${
                isToday
                  ? 'bg-blue-950/40 border-blue-500/50 shadow-lg shadow-blue-500/10'
                  : 'bg-slate-800/80 border-slate-700/80 hover:border-slate-600 hover:bg-slate-800'
              }`}
            >
              {/* Day & Date Header */}
              <div className="text-center pb-2 border-b border-slate-700/50">
                <div className={`text-sm font-bold ${isToday ? 'text-blue-400' : 'text-slate-100'}`}>
                  {dayName}
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  {formattedDate}
                </div>
              </div>

              {/* Weather Icon & Description */}
              <div className="flex flex-col items-center my-1 space-y-1">
                <Icon className={`w-8 h-8 ${weatherInfo.textClass}`} />
                <span className="text-[11px] text-slate-300 font-medium text-center line-clamp-1">
                  {weatherInfo.description}
                </span>
              </div>

              {/* Max & Min Temps */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-amber-400">
                    {formatTemp(dayData.temperature_2m_max, tempUnit)}
                  </span>
                  <span className="text-sky-400">
                    {formatTemp(dayData.temperature_2m_min, tempUnit)}
                  </span>
                </div>

                {/* Relative Temperature Range Visual Bar */}
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden relative">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-amber-500"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${widthPercent}%`,
                    }}
                  />
                </div>
              </div>

              {/* Precipitation if any */}
              <div className="pt-2 border-t border-slate-700/40 flex items-center justify-between text-[11px]">
                <span className="text-slate-400 flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-blue-400 shrink-0" />
                  Precip
                </span>
                <span
                  className={`font-medium ${
                    dayData.precipitation_sum > 0
                      ? 'text-cyan-300 font-bold'
                      : 'text-slate-500'
                  }`}
                >
                  {formatPrecipitation(dayData.precipitation_sum, tempUnit)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
