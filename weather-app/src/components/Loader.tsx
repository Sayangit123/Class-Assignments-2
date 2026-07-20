const Loader = () => {
  return (
    <div className="bg-white/15 backdrop-blur-xl border border-white/20 rounded-[32px] shadow-2xl p-10">

      <div className="flex flex-col items-center">

        <div className="relative w-16 h-16">

          <div className="absolute inset-0 rounded-full border-4 border-white/30"></div>

          <div className="absolute inset-0 rounded-full border-4 border-cyan-300 border-t-transparent animate-spin"></div>

        </div>

        <h2 className="mt-6 text-2xl font-semibold text-white">
          Loading...
        </h2>

        <p className="mt-2 text-white/70 text-center">
          Fetching the latest weather information
        </p>

      </div>

    </div>
  );
};

export default Loader;