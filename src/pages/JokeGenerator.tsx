import { useEffect, useState } from "react";
import { Smile } from "lucide-react";
import { type Joke } from "../types/interface/joke.interface";

const JokeGenerator = () => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchJoke = async (): Promise<void> => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      if (!res.ok) throw new Error("Failed to fetch joke");

      const data: Joke = await res.json();
      setJoke(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl text-center">
      
      <div className="flex items-center justify-center gap-2 mb-4">
        <Smile className="text-yellow-700" />
        <h2 className="text-2xl font-bold">Joke Generator</h2>
      </div>

      <button
        onClick={fetchJoke}
        className="flex items-center gap-2 mx-auto px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        New Joke
      </button>

      {loading && <p className="mt-4">Loading...</p>}
      {error && <p className="mt-4 text-red-500">{error}</p>}

      {joke && !loading && (
        <div className="mt-6">
          <p className="font-semibold">{joke.setup}</p>
          <p className="mt-2 text-gray-600">{joke.punchline}</p>
        </div>
      )}
    </div>
  );
};

export default JokeGenerator;