interface WeatherIconProps {
  iconCode: string;
  size?: number;
}

export default function WeatherIcon({ iconCode, size = 50 }: WeatherIconProps) {
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  return (
    <img
      src={iconUrl || "/placeholder.svg"}
      alt="Weather icon"
      width={size}
      height={size}
      className="weather-icon"
    />
  );
}
