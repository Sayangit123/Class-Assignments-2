import type { GitHubUser } from "../types/github";

interface UserCardProps {
  user: GitHubUser;
}

const UserCard = ({ user }: UserCardProps) => {
  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md mb-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        {/* Avatar */}
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-cyan-500/30 shadow-lg shadow-cyan-500/10 object-cover"
        />

        {/* Info */}
        <div className="flex-1 text-center sm:text-left space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {user.name || user.login}
              </h2>
              <p className="text-cyan-400 font-semibold">@{user.login}</p>
            </div>

            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-xs font-bold text-cyan-300 rounded-xl border border-cyan-500/30 transition-colors"
            >
              View Profile ↗
            </a>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed">
            {user.bio || "No bio available for this user."}
          </p>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-2 bg-slate-950/70 p-4 rounded-2xl border border-slate-800 text-center">
            <div>
              <span className="text-xs text-slate-400 block uppercase font-medium">Repos</span>
              <span className="text-lg font-bold text-cyan-400">{user.public_repos}</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block uppercase font-medium">Followers</span>
              <span className="text-lg font-bold text-cyan-400">{user.followers}</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 block uppercase font-medium">Following</span>
              <span className="text-lg font-bold text-cyan-400">{user.following}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;