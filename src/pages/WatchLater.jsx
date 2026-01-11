import { useWatchLater } from '../context/WatchLaterContext';
import MovieCard from '../components/MovieCard';
import './Favorites.css'; // Reuse Favorites styles

const WatchLater = () => {
    const { watchLaterList } = useWatchLater();

    return (
        <div className="favorites-page container">
            <h1>Watch Later</h1>

            {watchLaterList.length === 0 ? (
                <div className="empty-state">
                    <p>Your Watch Later list is empty.</p>
                    <p>Add movies you want to see!</p>
                </div>
            ) : (
                <div className="movies-grid">
                    {watchLaterList.map(movie => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default WatchLater;
