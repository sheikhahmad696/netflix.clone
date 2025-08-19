import { useEffect, useState } from 'react';
import './Row.css';
import axios from 'axios';

function Row({ title, fetchUrl, isLargeRow = false }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      if (!fetchUrl) {
        console.error("❌ fetchUrl is undefined for row:", title);
        return;
      }

      try {
        const request = await axios.get(fetchUrl);
        setMovies(request.data.results || []);
      } catch (error) {
        console.error("❌ Failed to fetch movies:", error);
      }
    }
    fetchData();
  }, [fetchUrl, title]);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map(movie => (
          <img
            key={movie.id}
            className={`row_poster${isLargeRow ? ' row__posterLarge' : ''}`}
            src={`https://image.tmdb.org/t/p/w500${
              isLargeRow ? movie.poster_path : movie.backdrop_path
            }`}
            alt={movie.name || movie.title}
          />
        ))}
      </div>
    </div>
  );
}

export default Row;
