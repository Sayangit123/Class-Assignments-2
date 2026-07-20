import React, { useState } from "react";

interface SearchBarProps {
  onSearch: (username: string) => void;
  loading: boolean;
}

const SearchBar = ({ onSearch, loading }: SearchBarProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto mb-8">
      <div className="relative flex items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search GitHub Username..."
          className="
            w-full
            pl-6
            pr-32
            py-4
            bg-slate-900/90
            border
            border-cyan-500/20
            rounded-full
            text-white
            placeholder-slate-400
            shadow-xl
            focus:outline-none
            focus:border-cyan-400
            focus:ring-2
            focus:ring-cyan-400/20
            transition-all
            text-base
          "
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="
            absolute
            right-2
            px-6
            py-2.5
            bg-gradient-to-r
            from-cyan-500
            to-teal-500
            hover:from-cyan-400
            hover:to-teal-400
            disabled:opacity-50
            text-slate-950
            font-extrabold
            rounded-full
            shadow-md
            shadow-cyan-500/20
            transition-all
            duration-200
            flex
            items-center
            gap-2
          "
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;