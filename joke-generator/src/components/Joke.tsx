import { useEffect, useState } from "react";
import Loader from "./Loader";
import { getRandomJoke } from "../api/jokeApi";
import type { Joke } from "../types/joke";

const JokeGenerator = () => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getRandomJoke();
      setJoke(data);
    } catch (error) {
      setError("Unable to fetch joke. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 flex justify-center items-center p-5">

      <div className="w-full max-w-xl">

        <div className="bg-white rounded-3xl shadow-2xl p-8">

          <h1 className="text-4xl font-bold text-center text-indigo-700 mb-2">
            😂 Joke Generator
          </h1>

          <p className="text-center text-gray-500 mb-8">
            Click the button to generate a random joke.
          </p>

          {loading && <Loader />}

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5 text-center">
              {error}
            </div>
          )}

          {!loading && joke && (
            <>
              <div className="bg-indigo-50 rounded-xl p-6 mb-5">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Setup
                </h2>

                <p className="text-lg text-gray-700">
                  {joke.setup}
                </p>
              </div>

              <div className="bg-pink-50 rounded-xl p-6">
                <h2 className="text-xl font-semibold text-pink-700 mb-4">
                  Punchline
                </h2>

                <p className="text-lg font-medium text-gray-800">
                  {joke.punchline}
                </p>
              </div>
            </>
          )}

          <button
            onClick={fetchJoke}
            className="mt-8 w-full bg-indigo-700 hover:bg-indigo-800 text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            🎲 Generate New Joke
          </button>

        </div>

      </div>

    </div>
  );
};

export default JokeGenerator;