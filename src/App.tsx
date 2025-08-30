import { useState, useEffect } from "react";

const API_KEY = "554b6635"; 
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

function App() {
  const [query, setQuery] = useState("avengers"); 
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim() !== "") {
        fetchMovies(query);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const fetchMovies = async (searchTerm: string) => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${API_URL}&s=${searchTerm}`);
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError("No movies found.");
      }
    } catch (err) {
      setError("Failed to fetch movies.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🎬 Movies Explorer</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-1/2 px-4 py-2 rounded-lg text-black outline-none"
        />
      </div>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-400">{error}</p>}


      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-gray-800 p-3 rounded-lg shadow hover:scale-105 transition"
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}
              alt={movie.Title}
              className="w-full h-72 object-cover rounded-md"
            />
            <h2 className="mt-2 font-semibold">{movie.Title}</h2>
            <p className="text-sm text-gray-400">{movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

