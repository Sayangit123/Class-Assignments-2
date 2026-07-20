import { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import axiosInstance from "../api/axiosInstance";
import { API_KEY, WEATHER_ENDPOINT } from "../utils/api";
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

      const response = await axiosInstance.get(
        `${WEATHER_ENDPOINT}?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);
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
    Default: "from-sky-500 via-blue-600 to-indigo-700",
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${
        backgrounds[weatherType]
      } flex items-center justify-center transition-all duration-700 px-4`}
    >
      <div className="w-full max-w-md">

        <h1 className="text-4xl font-bold text-center text-white mb-8 tracking-wide">
          Weather App
        </h1>

        <SearchBar onSearch={fetchWeather} />

        <div className="mt-6">
          {loading && <Loader />}

          {!loading && error && (
            <ErrorMessage message={error} />
          )}

          {!loading && !error && weather && (
            <WeatherCard weather={weather} />
          )}

          {!loading && !weather && !error && (
            <div className="bg-white/15 backdrop-blur-xl rounded-[32px] border border-white/20 shadow-2xl p-10 text-center">

              <h2 className="text-3xl font-semibold text-white">
                Welcome 👋
              </h2>

              <p className="text-white/80 mt-3">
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