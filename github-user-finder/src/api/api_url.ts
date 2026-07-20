export const API_URLS = {
  USER: (username: string) => `/users/${username}`,
  REPOS: (username: string) => `/users/${username}/repos?sort=updated&per_page=100`,
};