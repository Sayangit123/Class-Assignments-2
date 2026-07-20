interface SearchBarProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

const SearchBar = ({ search, setSearch }: SearchBarProps) => {
  return (
    <div className="flex justify-center">
      <div className="relative w-full max-w-2xl">
        <svg
          className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>

        <input
          type="text"
          placeholder="Search post title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            pl-14
            pr-6
            py-3.5
            rounded-full
            border-0
            shadow-md
            bg-white
            focus:outline-none
            focus:ring-2
            focus:ring-blue-400
            text-gray-800
            placeholder-gray-400
            text-base
            transition-all
          "
        />
      </div>
    </div>
  );
};

export default SearchBar;