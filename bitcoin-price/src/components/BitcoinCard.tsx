import { useEffect, useState } from "react";
import { getBitcoinPrice } from "../api/bitcoinApi";
import type { BitcoinPriceResponse } from "../types/bitcoin";
import Loader from "./Loader";

const BitcoinCard = () => {
  const [data, setData] = useState<BitcoinPriceResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string>("");

  const fetchPrice = async (isAuto = false) => {
    try {
      if (isAuto) setIsRefreshing(true);
      const result = await getBitcoinPrice();
      setData(result);

      // Format current timestamp for the "Updated at" display
      const now = new Date();
      setLastUpdatedTime(now.toLocaleTimeString());
    } catch (error) {
      console.error("Failed to fetch Bitcoin price:", error);
    } finally {
      setLoading(false);
      setTimeout(() => setIsRefreshing(false), 400);
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchPrice();

    // Auto refresh every 10 seconds (Polling)
    const interval = setInterval(() => {
      fetchPrice(true);
    }, 10000);

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []);

  // Format USD price with commas
  const formattedPrice = data?.bitcoin?.usd
    ? new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(data.bitcoin.usd)
    : "$0";

  return (
    <div className="w-full max-w-md mx-auto bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden text-white font-sans">
      {/* Header */}
      <div className="p-8 text-center pb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 font-bold text-4xl mb-3 shadow-inner">
          ₿
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">Bitcoin Tracker</h1>
        <p className="text-slate-300 text-sm mt-1">Live Bitcoin Price (USD)</p>
      </div>

      {/* Main Display Area */}
      <div className="bg-slate-800/80 px-6 py-8 text-center border-t border-b border-slate-700/60">
        <span className="text-sm font-medium text-slate-300 tracking-wide uppercase">
          Current Price
        </span>

        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="text-5xl font-black text-amber-400 my-2 tracking-tight">
              {formattedPrice}
            </div>

            <p className="text-xs text-slate-400 mt-2">
              Updated at <span className="text-slate-200 font-semibold">{lastUpdatedTime}</span>
            </p>
          </>
        )}
      </div>

      {/* Action Button */}
      <div className="p-4 bg-slate-900/80">
        <button
          onClick={() => fetchPrice(true)}
          disabled={loading || isRefreshing}
          className="
            w-full
            py-3
            px-4
            bg-amber-500
            hover:bg-amber-400
            active:scale-[0.98]
            disabled:opacity-50
            text-slate-950
            font-bold
            rounded-xl
            shadow-lg
            transition-all
            duration-150
            flex
            items-center
            justify-center
            gap-2
          "
        >
          <svg
            className={`w-5 h-5 ${isRefreshing ? "animate-spin" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          {isRefreshing ? "Refreshing..." : "Refresh Price"}
        </button>
      </div>
    </div>
  );
};

export default BitcoinCard;