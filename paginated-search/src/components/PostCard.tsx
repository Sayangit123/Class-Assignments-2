import type { Post } from "../types/post";

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <div className="w-full bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full min-h-[260px]">
      {/* Header & Body */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            POST #{post.id}
          </span>
          <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>

        <h2 className="text-base font-bold text-gray-900 leading-snug mb-2 line-clamp-2">
          {post.title}
        </h2>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-4">
          {post.body}
        </p>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 pt-4 mt-6 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          User {post.userId}
        </span>

        <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1">
          Read More
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PostCard;