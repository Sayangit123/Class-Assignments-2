import { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { getWeatherData } from "../utils/api";
import type { WeatherData } from "../types/weather";

const Home = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (city: string) => {
    if (!city.trim()) return;

    try {
      setLoading(true);
      setError("");

      const data = await getWeatherData(city);
      setWeather(data);
    } catch {
      setWeather(null);
      setError("City not found");
    } finally {
      setLoading(false);
    }
  };

  const weatherType = weather?.weather?.[0]?.main || "Default";

  const backgrounds: Record<string, string> = {
    Clear: "from-sky-400 via-blue-500 to-indigo-600",
    Clouds: "from-sky-500 via-blue-600 to-indigo-700",
    Rain: "from-slate-500 via-slate-700 to-slate-900",
    Drizzle: "from-cyan-400 via-blue-600 to-indigo-700",
    Thunderstorm: "from-gray-700 via-slate-900 to-black",
    Snow: "from-cyan-100 via-sky-200 to-blue-400",
    Mist: "from-gray-300 via-gray-500 to-gray-700",
    Haze: "from-gray-300 via-slate-500 to-gray-700",
    Default: "from-blue-500 via-blue-600 to-indigo-700",
  };

  const cardBackgrounds: Record<string, string> = {
    Clear: "from-sky-300 via-blue-400 to-indigo-500",
    Clouds: "from-sky-400 via-blue-500 to-indigo-600",
    Rain: "from-slate-400 via-slate-600 to-slate-800",
    Drizzle: "from-cyan-300 via-blue-500 to-indigo-600",
    Thunderstorm: "from-gray-600 via-slate-800 to-black",
    Snow: "from-cyan-50 via-sky-100 to-blue-300",
    Mist: "from-gray-200 via-gray-400 to-gray-600",
    Haze: "from-gray-200 via-slate-400 to-gray-600",
    Default: "from-sky-400 via-blue-500 to-indigo-600",
  };

  return (
    <div
      className={`min-h-screen w-full bg-gradient-to-br ${backgrounds[weatherType]} flex items-center justify-center transition-all duration-700 px-4 py-10`}
    >
      <div
        className={`w-full max-w-md rounded-[28px] bg-gradient-to-br ${cardBackgrounds[weatherType]} shadow-2xl p-8 transition-all duration-700`}
      >

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-white mb-6 flex items-center justify-center gap-2">
          <span>🌤️</span> Weather App
        </h1>

        {/* Search */}
        <SearchBar onSearch={fetchWeather} />

        <div className="mt-8">
          {loading && <Loader />}

          {!loading && error && <ErrorMessage message={error} />}

          {!loading && !error && weather && <WeatherCard weather={weather} />}

          {!loading && !weather && !error && (
            <div className="flex flex-col items-center gap-2 text-center">
              <h2 className="text-2xl font-semibold text-white">
                Welcome 👋
              </h2>
              <p className="text-white/80">
                Search any city to check the latest weather.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;