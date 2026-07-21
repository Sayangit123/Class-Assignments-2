import axiosInstance from '../api/axiosInstance';
import type { WeatherData } from '../types/weather';

export const getWeatherData = async (city: string): Promise<WeatherData> => {
  const response = await axiosInstance.get<WeatherData>('/weather', {
    params: {
      q: city,
      units: 'metric',
      appid: import.meta.env.VITE_WEATHER_API_KEY,
    },
  });
  return response.data;
};