import React from 'react';
import { SearchX, MapPin, ArrowRight } from 'lucide-react';
import { GeoLocation } from '../types/weather';
import { PRESET_CITIES } from '../data/presetCities';

interface CityNotFoundProps {
  searchedQuery: string;
  onSelectCity: (city: GeoLocation) => void;
  onClearSearch: () => void;
}

export const CityNotFound: React.FC<CityNotFoundProps> = ({
  searchedQuery,
  onSelectCity,
  onClearSearch,
}) => {
  return (
    <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-8 text-center max-w-2xl mx-auto my-8 shadow-2xl space-y-6">
      <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-center mx-auto text-amber-400">
        <SearchX className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-white tracking-tight">
          City Not Found
        </h3>
        <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
          We couldn't find any location matching{' '}
          <span className="font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            "{searchedQuery}"
          </span>
          . Please double-check the spelling or try searching for a major nearby city.
        </p>
      </div>

      <div className="pt-4 border-t border-slate-700/60 space-y-3">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Or select a popular city:
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {PRESET_CITIES.map((city) => (
            <button
              key={city.id}
              onClick={() => onSelectCity(city)}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white text-xs font-medium transition-all flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              {city.name}, {city.country}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onClearSearch}
        className="inline-flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors pt-2"
      >
        <span>Clear search and reset</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
