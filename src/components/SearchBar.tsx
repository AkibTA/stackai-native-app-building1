import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X, Loader2, Navigation, Check } from 'lucide-react';
import { GeoLocation } from '../types/weather';
import { searchCities } from '../services/weatherApi';
import { PRESET_CITIES } from '../data/presetCities';

interface SearchBarProps {
  onSelectCity: (location: GeoLocation) => void;
  onUseCurrentLocation: () => void;
  isLoadingLocation?: boolean;
  selectedCityName?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectCity,
  onUseCurrentLocation,
  isLoadingLocation,
  selectedCityName,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeoLocation[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounced autocomplete search
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      setIsOpen(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const results = await searchCities(trimmed);
        setSuggestions(results);
        setIsOpen(true);
        setSelectedIndex(-1);
      } catch (err) {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (city: GeoLocation) => {
    setQuery(city.name);
    setIsOpen(false);
    onSelectCity(city);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
      handleSelect(suggestions[selectedIndex]);
      return;
    }

    if (query.trim()) {
      // If suggestions available, select first
      if (suggestions.length > 0) {
        handleSelect(suggestions[0]);
      } else {
        // Fallback search trigger
        onSelectCity({
          id: Date.now(),
          name: query.trim(),
          latitude: 0,
          longitude: 0,
        });
        setIsOpen(false);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-3">
      <div className="relative" ref={dropdownRef}>
        <form onSubmit={handleSubmit} className="relative">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => {
                if (suggestions.length > 0) setIsOpen(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search city by name (e.g., Tokyo, London, Sydney)..."
              className="w-full pl-12 pr-28 py-3.5 bg-slate-800/90 hover:bg-slate-800 focus:bg-slate-900 border border-slate-700/80 focus:border-blue-500/80 rounded-2xl text-slate-100 placeholder-slate-400 text-sm sm:text-base outline-none shadow-xl transition-all duration-200"
            />

            <div className="absolute right-3 flex items-center gap-1.5">
              {isSearching && (
                <Loader2 className="w-4 h-4 text-blue-400 animate-spin mr-1" />
              )}

              {query && !isSearching && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-700/60 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Use My Location Button */}
              <button
                type="button"
                onClick={onUseCurrentLocation}
                disabled={isLoadingLocation}
                title="Use current geolocation"
                className="flex items-center gap-1 px-2.5 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 hover:text-blue-300 border border-blue-500/30 rounded-xl text-xs font-medium transition-all disabled:opacity-50"
              >
                {isLoadingLocation ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Navigation className="w-3.5 h-3.5" />
                )}
                <span className="hidden sm:inline">My Location</span>
              </button>
            </div>
          </div>
        </form>

        {/* Autocomplete Suggestions Dropdown */}
        {isOpen && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700/90 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-slate-700/50">
            {suggestions.map((city, idx) => {
              const isSelected = idx === selectedIndex;
              const isCurrent =
                selectedCityName?.toLowerCase() === city.name.toLowerCase();

              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => handleSelect(city)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full px-4 py-3 text-left flex items-center justify-between transition-colors ${
                    isSelected ? 'bg-blue-600/20 text-white' : 'text-slate-200 hover:bg-slate-700/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                    <div>
                      <span className="font-semibold text-sm sm:text-base text-slate-100">
                        {city.name}
                      </span>
                      <span className="text-xs text-slate-400 ml-2">
                        {[city.admin1, city.country].filter(Boolean).join(', ')}
                      </span>
                    </div>
                  </div>

                  {isCurrent && (
                    <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                      <Check className="w-3 h-3" /> Selected
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Preset Popular Cities Quick-Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
        <span className="text-slate-400 font-medium shrink-0 flex items-center gap-1">
          Popular:
        </span>
        {PRESET_CITIES.map((city) => {
          const isActive = selectedCityName?.toLowerCase() === city.name.toLowerCase();
          return (
            <button
              key={city.id}
              onClick={() => onSelectCity(city)}
              className={`px-3 py-1 rounded-full border transition-all shrink-0 font-medium ${
                isActive
                  ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/20'
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              {city.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
