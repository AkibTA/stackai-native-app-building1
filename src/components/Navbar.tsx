import React from 'react';
import { CloudSun, RefreshCw, Compass } from 'lucide-react';
import { TempUnit, WindUnit } from '../types/weather';

interface NavbarProps {
  tempUnit: TempUnit;
  windUnit: WindUnit;
  onTempUnitChange: (unit: TempUnit) => void;
  onWindUnitChange: (unit: WindUnit) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
  lastUpdated?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  tempUnit,
  windUnit,
  onTempUnitChange,
  onWindUnitChange,
  onRefresh,
  isRefreshing,
  lastUpdated,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <CloudSun className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              Weather Intelligence
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">
              Open-Meteo Real-time Forecast & Planning
            </p>
          </div>
        </div>

        {/* Controls: Unit Switches & Refresh */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Temperature Unit Switcher */}
          <div className="bg-slate-800/90 p-1 rounded-lg border border-slate-700/80 flex items-center gap-1">
            <button
              onClick={() => onTempUnitChange('C')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                tempUnit === 'C'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              °C
            </button>
            <button
              onClick={() => onTempUnitChange('F')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                tempUnit === 'F'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              °F
            </button>
          </div>

          {/* Wind Speed Unit Selector */}
          <div className="hidden sm:flex bg-slate-800/90 p-1 rounded-lg border border-slate-700/80 items-center gap-1">
            <button
              onClick={() => onWindUnitChange('kmh')}
              className={`px-2 py-1 text-[11px] font-medium rounded-md transition-all ${
                windUnit === 'kmh'
                  ? 'bg-slate-700 text-cyan-300'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              km/h
            </button>
            <button
              onClick={() => onWindUnitChange('mph')}
              className={`px-2 py-1 text-[11px] font-medium rounded-md transition-all ${
                windUnit === 'mph'
                  ? 'bg-slate-700 text-cyan-300'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              mph
            </button>
            <button
              onClick={() => onWindUnitChange('ms')}
              className={`px-2 py-1 text-[11px] font-medium rounded-md transition-all ${
                windUnit === 'ms'
                  ? 'bg-slate-700 text-cyan-300'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              m/s
            </button>
          </div>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            title={lastUpdated ? `Last updated: ${lastUpdated}` : 'Refresh weather data'}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors flex items-center justify-center disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-blue-400' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
};
