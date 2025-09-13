import type { WeatherData } from "../types/weather";

export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
  if (!apiKey) {
    throw new Error(
      "API key is not configured. Please add OPENWEATHER_API_KEY to your environment variables."
    );
  }
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${apiKey}`,
      { next: { revalidate: 1800 } }
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(
          `City "${city}" not found. Please check the spelling and try again.`
        );
      }
      throw new Error(`Weather API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
}
