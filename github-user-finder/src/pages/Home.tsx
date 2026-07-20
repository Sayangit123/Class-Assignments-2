import { useState } from "react";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import RepoCard from "../components/RepoCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { getGitHubUser, getGitHubRepos } from "../api/githubApi";
import type { GitHubUser, GitHubRepo } from "../types/github";

const Home = () => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (username: string) => {
    setLoading(true);
    setError(null);
    setUser(null);
    setRepos([]);

    try {
      const [userData, reposData] = await Promise.all([
        getGitHubUser(username),
        getGitHubRepos(username),
      ]);
      setUser(userData);
      setRepos(reposData);
    } catch (err: any) {
      if (err.response && err.response.status === 404) {
        setError(`No GitHub account found for "${username}"`);
      } else {
        setError("Failed to fetch data. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-gray-900 to-slate-950 text-slate-100 flex flex-col items-center justify-center px-4 py-12 font-sans">
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div className="text-center mb-8 w-full">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-4 shadow-lg shadow-cyan-500/10">
            <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 mb-2">
            GitHub User Finder
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            Search GitHub users and explore their public repositories.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full">
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        {/* Content Area */}
        <div className="w-full">
          {loading && <Loader />}
          {error && <ErrorMessage message={error} />}

          {user && !loading && (
            <>
              <UserCard user={user} />

              {/* Repositories Section */}
              {repos.length > 0 && (
                <div className="w-full mt-8">
                  <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
                    <span>📦</span> Public Repositories ({repos.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    {repos.map((repo) => (
                      <RepoCard key={repo.id} repo={repo} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;