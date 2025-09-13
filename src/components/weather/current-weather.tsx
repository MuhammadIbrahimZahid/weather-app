import { formatTemperature } from "@/libs/utils";
import type { WeatherData } from "@/libs/types/weather";
import WeatherIcon from "./weather-icon";

interface CurrentWeatherProps {
  data: WeatherData;
}

export default function CurrentWeather({ data }: CurrentWeatherProps) {
  const { name, main, weather, sys } = data;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {name}
              {sys.country && (
                <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">
                  {sys.country}
                </span>
              )}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-4xl font-bold text-slate-800 dark:text-white">
              {formatTemperature(main.temp)}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Feels like {formatTemperature(main.feels_like)}
            </span>
          </div>
        </div>

        <div className="flex items-center mt-6">
          <WeatherIcon iconCode={weather[0].icon} size={64} />
          <div className="ml-4">
            <p className="text-xl font-medium text-slate-800 dark:text-white capitalize">
              {weather[0].description}
            </p>
            <div className="flex gap-4 mt-1 text-slate-500 dark:text-slate-400">
              <span>H: {formatTemperature(main.temp_max)}</span>
              <span>L: {formatTemperature(main.temp_min)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
