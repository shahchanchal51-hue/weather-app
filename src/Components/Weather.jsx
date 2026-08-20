import { useQuery } from "@tanstack/react-query";
import { getWeather } from "../api/weather.api";
import WeatherDetail from "./WeatherDetails";

function Weather({ city }) {
  const { data, error, isLoading } = useQuery({
    queryKey: ["weather", city],
    queryFn: () => getWeather(city),
    enabled: !!city, // Only fetch data if city is not empty
  });

  if (isLoading) {
    return <div className="text-slate-500">Loading...</div>;
  }

  if (error) {
    return (
      <div className="text-red-500">
        Error: Could not fetch weather data. Please try again with a valid city
        name.
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-slate-500">
        Search for a city to see the weather.
      </div>
    );
  }

  const w = data.weather[0];
  const iconUrl = `https://openweathermap.org/img/wn/${w.icon}@2x.png`;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
      <h2 className="text-xl font-bold text-slate-800">
        {data.name}, {data.sys.country}
      </h2>

      <div className="flex items-center justify-center gap-2 my-1">
        <img
          src={iconUrl}
          alt={w.description}
          width="80"
          height="80"
        />

        <span className="text-5xl font-bold text-sky-600">
          {Math.round(data.main.temp)}°C
        </span>
      </div>

      <p className="capitalize text-slate-500 mb-4">
        {w.description}
      </p>

      <div className="flex justify-between gap-2">
        <WeatherDetail
          value={`${data.main.humidity}%`}
          label="Humidity"
        />

        <WeatherDetail
          value={`${data.wind.speed} m/s`}
          label="Wind"
        />

        <WeatherDetail
          value={`${Math.round(data.main.feels_like)}°`}
          label="Feels"
        />
      </div>
    </div>
  );
}

export default Weather;