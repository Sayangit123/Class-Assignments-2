import axiosInstance from "./axiosInstance";
import { API_URLS } from "./api_url";
import type { GitHubUser, GitHubRepo } from "../types/github";

export const getGitHubUser = async (username: string): Promise<GitHubUser> => {
  const response = await axiosInstance.get<GitHubUser>(API_URLS.USER(username));
  return response.data;
};

export const getGitHubRepos = async (username: string): Promise<GitHubRepo[]> => {
  const response = await axiosInstance.get<GitHubRepo[]>(API_URLS.REPOS(username));
  return response.data;
};