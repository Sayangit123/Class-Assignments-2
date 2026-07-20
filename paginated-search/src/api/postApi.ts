import api from "./axiosInstance";
import { API_URL } from "./api_url";
import type { Post } from "../types/post";

export const getPosts = async (
  search: string,
  page: number
): Promise<Post[]> => {
  const response = await api.get<Post[]>(API_URL.POSTS, {
    params: {
      q: search,
      _page: page,
      _limit: 10,
    },
  });

  return response.data;
};