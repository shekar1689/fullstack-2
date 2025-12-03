import { useState } from "react";
import "./LandingPage.css";
import Popup from "../common/components/Popup/Popup.js";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cardLoading, setCardLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      setHasSearched(true);
      const response = await fetch(
        `http://www.omdbapi.com/?apikey=3428db45&s=${searchQuery}`
      );
      const data = await response.json();
      setLoading(false);
      if (data.Search) {
        setMovies(data.Search);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
      setMovies([]);
    }
  };

  const getMovieById = async (movieId) => {
    setCardLoading(true);
    try {
      const response = await fetch(
        `http://www.omdbapi.com/?apikey=3428db45&i=${movieId}&plot=short`
      );
      const data = await response.json();
      setCardLoading(false);
      return data;
    } catch (error) {
      console.error("Error fetching movie details:", error);
      setCardLoading(false);
      return null;
    }
  };

  const handleAddMovie = (movie) => {
    setSelectedMovie(movie);
    getMovieById(movie.imdbID).then((movieDetails) => {
      if (movieDetails) {
        setSelectedMovie(movieDetails);
        setIsPopupOpen(movieDetails);
      }
    });
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="landing-page">
      <div className="header">
        <h1>Movie Search</h1>
        <p>Find your favorite movies and add them to your list.</p>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
      <div className="search-container">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for movies..."
          className="search-input"
        />
        <button onClick={handleSearch} className="search-button">
          Search
        </button>
      </div>

      {hasSearched && !loading ? (
        movies.length > 0 ? (
          <div className="movies-grid">
            {movies.map((movie) => (
              <div key={movie.imdbID} className="movie-card">
                <div className="movie-image">
                  <img src={movie?.Poster} alt="poster" />
                </div>
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
                {cardLoading && movie.imdbID === selectedMovie?.imdbID ? (
                  <p>Loading...</p>
                ) : (
                  <button
                    className="add-movie-button"
                    onClick={() => handleAddMovie(movie)}
                  >
                    Add Movie
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p>No movie found</p>
        )
      ) : null}

      <Popup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        movie={selectedMovie}
      />
    </div>
  );
}

export default LandingPage;
