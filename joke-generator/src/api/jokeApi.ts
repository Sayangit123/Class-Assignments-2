import api from "./axiosInstance";
import { API_URL } from "./api_url";
import type { Joke } from "../types/joke";

export const getRandomJoke = async (): Promise<Joke> => {
  const response = await api.get<Joke>(API_URL.RANDOM_JOKE);
  return response.data;
};