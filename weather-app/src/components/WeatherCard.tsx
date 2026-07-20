import type { WeatherData } from "../types/weather";
import {
  Droplets,
  Wind,
  Thermometer,
  Gauge,
} from "lucide-react";

interface WeatherCardProps {
  weather: WeatherData;
}

const WeatherCard = ({ weather }: WeatherCardProps) => {
  return (
    <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-[32px] shadow-2xl p-8 text-white">

      {/* Weather Icon */}

      <div className="flex justify-center">
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
          alt={weather.weather[0].description}
          className="w-32 h-32"
        />
      </div>

      {/* Temperature */}

      <h1 className="text-center text-6xl font-bold mt-2">
        {Math.round(weather.main.temp)}°C
      </h1>

      {/* Weather */}

      <p className="text-center text-xl capitalize text-white/90 mt-2">
        {weather.weather[0].description}
      </p>

      {/* City */}

      <h2 className="text-center text-3xl font-semibold mt-2">
        {weather.name}, {weather.sys.country}
      </h2>

      {/* Info Cards */}

      <div className="grid grid-cols-2 gap-4 mt-8">

        <div className="bg-white/15 rounded-2xl p-4 text-center">

          <Droplets
            className="mx-auto text-cyan-300 mb-2"
            size={28}
          />

          <p className="text-sm text-white/70">
            Humidity
          </p>

          <h3 className="text-xl font-bold">
            {weather.main.humidity}%
          </h3>

        </div>

        <div className="bg-white/15 rounded-2xl p-4 text-center">

          <Wind
            className="mx-auto text-green-300 mb-2"
            size={28}
          />

          <p className="text-sm text-white/70">
            Wind
          </p>

          <h3 className="text-xl font-bold">
            {weather.wind.speed} m/s
          </h3>

        </div>

        <div className="bg-white/15 rounded-2xl p-4 text-center">

          <Thermometer
            className="mx-auto text-orange-300 mb-2"
            size={28}
          />

          <p className="text-sm text-white/70">
            Feels Like
          </p>

          <h3 className="text-xl font-bold">
            {Math.round(weather.main.feels_like)}°C
          </h3>

        </div>

        <div className="bg-white/15 rounded-2xl p-4 text-center">

          <Gauge
            className="mx-auto text-pink-300 mb-2"
            size={28}
          />

          <p className="text-sm text-white/70">
            Pressure
          </p>

          <h3 className="text-xl font-bold">
            {weather.main.pressure} hPa
          </h3>

        </div>

      </div>

    </div>
  );
};

export default WeatherCard;