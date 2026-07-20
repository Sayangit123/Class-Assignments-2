import type { GitHubRepo } from "../types/github";

interface RepoCardProps {
  repo: GitHubRepo;
}

const RepoCard = ({ repo }: RepoCardProps) => {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="
        block
        p-5
        bg-slate-900/60
        hover:bg-slate-800/80
        border
        border-slate-800
        hover:border-cyan-500/40
        rounded-2xl
        shadow-lg
        transition-all
        duration-200
        group
        flex
        flex-col
        justify-between
        h-full
      "
    >
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-base font-bold text-cyan-300 group-hover:text-cyan-200 truncate pr-2">
            {repo.name}
          </h3>
          <span className="text-xs text-slate-400 font-mono">↗</span>
        </div>

        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
          {repo.description || "No description provided."}
        </p>
      </div>

      <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
        {repo.language && (
          <span className="flex items-center gap-1 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            {repo.language}
          </span>
        )}
        <span>⭐ {repo.stargazers_count}</span>
        <span>🍴 {repo.forks_count}</span>
      </div>
    </a>
  );
};

export default RepoCard;