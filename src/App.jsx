import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // Default search so the page isn't empty

  // PUT YOUR NEW OMDB API KEY HERE
  const API_KEY = "3a51cee4";

  // OMDB uses 's' for search term
  const URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`;

  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true);
        const response = await axios.get(URL);

        // OMDB returns an error object if no movies are found
        if (response.data.Response === "False") {
          setError("No movies found for that search.");
          setMovies([]);
        } else {
          setMovies(response.data.Search); // OMDB puts the array inside 'Search'
          setError(null);
        }
      } catch (error) {
        setError("Failed to fetch movies.");
      } finally {
        setLoading(false);
      }
    }

    // Only fetch if searchTerm is not empty
    if (searchTerm.trim() !== "") {
      fetchMovies();
    }
  }, [searchTerm]);

  return (
    <div className="app-container">
      <h1>Movie Explorer</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search movies (e.g., Batman)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {error && <p className="error" style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

      {loading ? (
        <h2 style={{ textAlign: 'center' }}>Loading...</h2>
      ) : (
        <div className="movie-grid">
          {movies?.map((movie) => (
            // OMDB uses 'imdbID' instead of 'id'
            <div key={movie.imdbID} className="movie-card">

              {/* Check if Poster is exactly "N/A" */}
              {movie.Poster !== "N/A" ? (
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-auto"
                />
              ) : (
                <div className="w-full h-64 bg-gray-700 flex items-center justify-center">
                  <span className="text-gray-400">No Poster</span>
                </div>
              )}

              <h3>{movie.Title}</h3>
              <p>📅 {movie.Year}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;