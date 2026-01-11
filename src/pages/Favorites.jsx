import { useFavorites } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';
import './Favorites.css';

const Favorites = () => {
    const { favorites } = useFavorites();

    return (
        <div className="favorites-page container">
            <h1>Your Favorites</h1>

            {favorites.length === 0 ? (
                <div className="empty-state">
                    <p>You haven't added any movies to favorites yet.</p>
                    <p>Go back to find some!</p>
                </div>
            ) : (
                <div className="movies-grid">
                    {favorites.map(movie => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favorites;
