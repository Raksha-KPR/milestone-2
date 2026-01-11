import { Link } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
    return (
        <div className="movie-card">
            <Link to={`/movie/${movie.imdbID}`}>
                <div className="poster-wrapper">
                    <img
                        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
                        alt={movie.Title}
                        loading="lazy"
                    />
                </div>
                <div className="movie-info">
                    <h3>{movie.Title}</h3>
                    <p>{movie.Year}</p>
                </div>
            </Link>
        </div>
    );
};

export default MovieCard;
