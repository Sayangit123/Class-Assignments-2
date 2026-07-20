import { useEffect, useState } from "react";
import Loader from "./Loader";
import PostCard from "./PostCard";
import SearchBar from "./SearchBar";
import { getPosts } from "../api/postApi";
import type { Post } from "../types/post";

const SearchPosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadPosts();
  }, [page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      loadPosts(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const loadPosts = async (currentPage = page) => {
    try {
      setLoading(true);
      const data = await getPosts(search, currentPage);
      setPosts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const hasNextPage = posts.length >= 10;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="flex items-center justify-center gap-2.5 text-3xl md:text-4xl font-extrabold text-white">
            <span role="img" aria-label="book">
              📖
            </span>
            Post Explorer
          </h1>

          <p className="text-white/80 mt-1.5 text-sm md:text-base">
            Search and explore posts with ease
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <SearchBar search={search} setSearch={setSearch} />
        </div>

        {/* Content */}
        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5">
                <button
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="
                    flex
                    items-center
                    gap-1
                    text-white
                    font-medium
                    text-sm
                    px-3
                    py-1.5
                    rounded-full
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                    hover:bg-white/10
                    transition-colors
                  "
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                <button
                  onClick={() => setPage(page)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold text-xs shadow-sm"
                >
                  {page}
                </button>

                {hasNextPage && (
                  <button
                    onClick={() => setPage(page + 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-gray-700 font-semibold text-xs hover:bg-gray-100 transition-colors"
                  >
                    {page + 1}
                  </button>
                )}

                <button
                  onClick={() => setPage((prev) => prev + 1)}
                  disabled={!hasNextPage}
                  className="
                    flex
                    items-center
                    gap-1
                    text-white
                    font-medium
                    text-sm
                    px-3
                    py-1.5
                    rounded-full
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                    hover:bg-white/10
                    transition-colors
                  "
                >
                  Next
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SearchPosts;