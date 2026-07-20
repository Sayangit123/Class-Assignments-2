import { useState } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (city: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (!city.trim()) return;
    onSearch(city);
  };

  return (
    <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-3">

      <div className="flex items-center gap-3">

        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
          <Search size={20} className="text-white" />
        </div>

        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          className="flex-1 bg-transparent outline-none text-white placeholder:text-white/70 text-lg"
        />

        <button
          onClick={handleSearch}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-300"
        >
          Search
        </button>

      </div>

    </div>
  );
};

export default SearchBar;