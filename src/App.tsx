import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { PlanningRecommendations } from './components/PlanningRecommendations';
import { ForecastList } from './components/ForecastList';
import { TemperatureChart } from './components/TemperatureChart';
import { CityNotFound } from './components/CityNotFound';
import { ErrorMessage } from './components/ErrorMessage';
import { WeatherSkeleton } from './components/WeatherSkeleton';
import { GeoLocation, WeatherData, TempUnit, WindUnit } from './types/weather';
import { fetchWeatherForLocation, searchCities } from './services/weatherApi';
import { generateRecommendations } from './utils/recommendations';
import { PRESET_CITIES } from './data/presetCities';
import { CloudSun, Info, ExternalLink } from 'lucide-react';

export default function App() {
  // Weather state
  const [currentCity, setCurrentCity] = useState<GeoLocation>(PRESET_CITIES[1]); // London default
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(false);

  // Errors state
  const [isNotFound, setIsNotFound] = useState<boolean>(false);
  const [notFoundQuery, setNotFoundQuery] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Unit Preferences
  const [tempUnit, setTempUnit] = useState<TempUnit>('C');
  const [windUnit, setWindUnit] = useState<WindUnit>('kmh');

  // Load weather for location
  const loadWeather = useCallback(
    async (location: GeoLocation, showFullLoading: boolean = true) => {
      if (showFullLoading) {
        setIsLoading(true);
      } else {
        setIsRefreshing(true);
      }

      setIsNotFound(false);
      setErrorMessage(null);

      try {
        let targetLocation = location;

        // If lat/lon are 0 (e.g. raw text search), search geocoding API first
        if (!location.latitude && !location.longitude && location.name) {
          const results = await searchCities(location.name);
          if (!results || results.length === 0) {
            setIsNotFound(true);
            setNotFoundQuery(location.name);
            setWeatherData(null);
            setIsLoading(false);
            setIsRefreshing(false);
            return;
          }
          targetLocation = results[0];
        }

        const data = await fetchWeatherForLocation(targetLocation);
        setCurrentCity(targetLocation);
        setWeatherData(data);
      } catch (err: any) {
        console.error('Error fetching weather:', err);
        setErrorMessage(
          err.message ||
            'Unable to fetch weather data. Please check your network connection and try again.'
        );
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    []
  );

  // Initial load
  useEffect(() => {
    loadWeather(PRESET_CITIES[1], true);
  }, [loadWeather]);

  // City selection handler
  const handleSelectCity = (city: GeoLocation) => {
    loadWeather(city, true);
  };

  // Gelocation handler
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const customLoc: GeoLocation = {
            id: Date.now(),
            name: 'Current Location',
            latitude,
            longitude,
          };
          await loadWeather(customLoc, true);
        } catch (e) {
          setErrorMessage('Could not load weather for your current position.');
        } finally {
          setIsLoadingLocation(false);
        }
      },
      (error) => {
        setIsLoadingLocation(false);
        let msg = 'Unable to access your geolocation.';
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'Geolocation permission denied. Please search for your city manually.';
        }
        alert(msg);
      },
      { timeout: 10000 }
    );
  };

  // Refresh handler
  const handleRefresh = () => {
    if (currentCity) {
      loadWeather(currentCity, false);
    }
  };

  // Derive planning recommendations
  const recommendations =
    weatherData && weatherData.current
      ? generateRecommendations(weatherData.current, weatherData.daily[0])
      : [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar
        tempUnit={tempUnit}
        windUnit={windUnit}
        onTempUnitChange={setTempUnit}
        onWindUnitChange={setWindUnit}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        lastUpdated={weatherData?.lastUpdated}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* City Search Bar & Presets */}
        <SearchBar
          onSelectCity={handleSelectCity}
          onUseCurrentLocation={handleUseCurrentLocation}
          isLoadingLocation={isLoadingLocation}
          selectedCityName={currentCity?.name}
        />

        {/* Dynamic Display Area: Loading / Error / City Not Found / Weather Content */}
        {isLoading ? (
          <WeatherSkeleton />
        ) : isNotFound ? (
          <CityNotFound
            searchedQuery={notFoundQuery}
            onSelectCity={handleSelectCity}
            onClearSearch={() => loadWeather(PRESET_CITIES[1], true)}
          />
        ) : errorMessage ? (
          <ErrorMessage
            message={errorMessage}
            onRetry={handleRefresh}
            isRetrying={isRefreshing}
          />
        ) : weatherData ? (
          <div className="space-y-8 transition-opacity duration-300">
            {/* 1. Current Weather Card */}
            <CurrentWeatherCard
              weatherData={weatherData}
              tempUnit={tempUnit}
              windUnit={windUnit}
              onRefresh={handleRefresh}
              isRefreshing={isRefreshing}
            />

            {/* 2. Planning Recommendations */}
            <PlanningRecommendations recommendations={recommendations} />

            {/* 3. 7-Day Forecast Cards */}
            <ForecastList daily={weatherData.daily} tempUnit={tempUnit} />

            {/* 4. 7-Day Temperature Trend Chart */}
            <TemperatureChart daily={weatherData.daily} tempUnit={tempUnit} />
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-900/60 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <CloudSun className="w-4 h-4 text-blue-400" />
            <span className="font-semibold text-slate-300">Weather Intelligence App</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-400">
            <Info className="w-3.5 h-3.5 text-slate-400" />
            <span>Powered by free, keyless</span>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline font-medium inline-flex items-center gap-0.5"
            >
              Open-Meteo APIs
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
