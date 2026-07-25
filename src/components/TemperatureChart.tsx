import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { TrendingUp, Thermometer } from 'lucide-react';
import { DailyForecast, TempUnit } from '../types/weather';
import { convertTemp, formatDate, formatPrecipitation } from '../utils/unitConversions';

interface TemperatureChartProps {
  daily: DailyForecast[];
  tempUnit: TempUnit;
}

export const TemperatureChart: React.FC<TemperatureChartProps> = ({ daily, tempUnit }) => {
  if (!daily || daily.length === 0) return null;

  // Prepare chart data with converted temperature values
  const chartData = daily.map((day) => {
    const { dayName, formattedDate } = formatDate(day.time);
    return {
      date: dayName,
      fullDate: formattedDate,
      rawDate: day.time,
      maxTemp: convertTemp(day.temperature_2m_max, tempUnit),
      minTemp: convertTemp(day.temperature_2m_min, tempUnit),
      precipitation: day.precipitation_sum,
    };
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 border border-slate-700/90 rounded-xl p-3 shadow-2xl backdrop-blur-md text-xs space-y-2">
          <p className="font-bold text-slate-100 border-b border-slate-800 pb-1">
            {data.date} ({data.fullDate})
          </p>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4 text-amber-400 font-semibold">
              <span>Max Temperature:</span>
              <span>{data.maxTemp}°{tempUnit}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-sky-400 font-semibold">
              <span>Min Temperature:</span>
              <span>{data.minTemp}°{tempUnit}</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-slate-300">
              <span>Precipitation:</span>
              <span>{formatPrecipitation(data.precipitation, tempUnit)}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-700/50 pb-3">
        <div className="flex items-center gap-2 text-slate-200">
          <TrendingUp className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-bold text-white tracking-tight">
            7-Day Temperature Trend
          </h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5 text-amber-400">
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
            Max Temp (°{tempUnit})
          </div>
          <div className="flex items-center gap-1.5 text-sky-400">
            <span className="w-3 h-3 rounded-full bg-sky-400 inline-block" />
            Min Temp (°{tempUnit})
          </div>
        </div>
      </div>

      <div className="h-64 sm:h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorMaxTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorMinTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#94a3b8"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#475569' }}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#475569' }}
              unit={`°`}
            />
            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="maxTemp"
              name="Max Temp"
              stroke="#f59e0b"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorMaxTemp)"
            />
            <Area
              type="monotone"
              dataKey="minTemp"
              name="Min Temp"
              stroke="#38bdf8"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorMinTemp)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
