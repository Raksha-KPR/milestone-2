import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import { useWatchLater } from '../context/WatchLaterContext';
import { useDownloads } from '../context/DownloadsContext';
import Loader from '../components/Loader';
import './MovieDetails.css';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    const { addFavorite, removeFavorite, isFavorite } = useFavorites();
    const { addToWatchLater, removeFromWatchLater, isInWatchLater } = useWatchLater();
    const { addToDownloads, removeFromDownloads, isDownloaded } = useDownloads();

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            const data = await getMovieDetails(id);
            setMovie(data);
            setLoading(false);
        };
        fetchDetails();
    }, [id]);

    if (loading) return <Loader />;
    if (!movie) return <div className="container error-message">Movie not found</div>;

    const isFav = isFavorite(movie.imdbID);
    const isWatchLater = isInWatchLater(movie.imdbID);
    const isDown = isDownloaded(movie.imdbID);

    const toggleFavorite = () => isFav ? removeFavorite(movie.imdbID) : addFavorite(movie);
    const toggleWatchLater = () => isWatchLater ? removeFromWatchLater(movie.imdbID) : addToWatchLater(movie);
    const toggleDownload = () => isDown ? removeFromDownloads(movie.imdbID) : addToDownloads(movie);

    return (
        <div className="container movie-details-page">
            <Link to="/" className="back-link">← Back to Search</Link>

            <div className="details-content">
                <div className="details-poster">
                    <img
                        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}
                        alt={movie.Title}
                    />
                </div>

                <div className="details-info">
                    <h1>{movie.Title} <span className="year">({movie.Year})</span></h1>

                    <div className="meta-tags">
                        <span className="tag">{movie.Rated}</span>
                        <span className="tag">{movie.Runtime}</span>
                        <span className="tag">{movie.Genre}</span>
                    </div>

                    <div className="rating">
                        <span className="imdb-label">IMDb</span>
                        <span className="score">{movie.imdbRating}</span>
                    </div>

                    <p className="plot">{movie.Plot}</p>

                    <div className="additional-info">
                        <p><strong>Director:</strong> {movie.Director}</p>
                        <p><strong>Actors:</strong> {movie.Actors}</p>
                        <p><strong>Released:</strong> {movie.Released}</p>
                    </div>

                    <div className="action-buttons">
                        <button
                            className={`fav-btn ${isFav ? 'active' : ''}`}
                            onClick={toggleFavorite}
                        >
                            {isFav ? '💔 Favorited' : '❤️ Add to Favorites'}
                        </button>

                        <button
                            className={`fav-btn ${isWatchLater ? 'active' : ''}`}
                            onClick={toggleWatchLater}
                        >
                            {isWatchLater ? '⏰ In Watch Later' : '🕑 Watch Later'}
                        </button>

                        <button
                            className={`fav-btn ${isDown ? 'active' : ''}`}
                            onClick={toggleDownload}
                        >
                            {isDown ? '✅ Downloaded' : '⬇️ Download'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
