"use client";

import { useState } from "react";
import type { WeatherData } from "@/libs/types/weather";
import { fetchWeatherByCity } from "@/libs/actions/weather-actions";
import CurrentWeather from "@/components/weather/current-weather";
import WeatherDetails from "@/components/weather/weather-details";
import SearchForm from "@/components/weather/search-form";

export default function WeatherApp() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (city: string) => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchWeatherByCity(city);
      setWeatherData(data);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to fetch weather data"
      );
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8 bg-gradient-to-b from-sky-100 to blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-slate-800 dark:text-white mb-8">
          Weather App
        </h1>

        <SearchForm onSearch={handleSearch} isLoading={loading} />

        {error && (
          <div className="p-4 bg-red-100 border border-red-300 rounded-lg text-red-700 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800">
            {error}
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center p-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}

        {weatherData && !loading && (
          <div className="space-y-6">
            <CurrentWeather data={weatherData} />
            <WeatherDetails data={weatherData} />
          </div>
        )}
      </div>
    </main>
  );
}
