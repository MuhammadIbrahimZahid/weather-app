import type { WeatherData } from "@/libs/types/weather";
import { Droplets, Wind, Sunrise, Sunset, Gauge } from "lucide-react";

interface WeatherDetailsProps {
  data: WeatherData;
}

export default function WeatherDetails({ data }: WeatherDetailsProps) {
  const { main, wind, sys } = data;

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-4">
        Weather Details
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-2">
          <Droplets className="h-5 w-5 text-blue-500" />
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Humidity
            </p>
            <p className="font-medium text-slate-800 dark:text-white">
              {main.humidity}%
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Wind className="h-5 w-5 text-blue-500" />
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Wind Speed
            </p>
            <p className="font-medium text-slate-800 dark:text-white">
              {wind.speed} m/s
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Gauge className="h-5 w-5 text-blue-500" />
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Pressure
            </p>
            <p className="font-medium text-slate-800 dark:text-white">
              {main.pressure} hPa
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Sunrise className="h-5 w-5 text-orange-500" />
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Sunrise
            </p>
            <p className="font-medium text-slate-800 dark:text-white">
              {formatTime(sys.sunrise)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Sunset className="h-5 w-5 text-orange-500" />
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Sunset</p>
            <p className="font-medium text-slate-800 dark:text-white">
              {formatTime(sys.sunset)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
