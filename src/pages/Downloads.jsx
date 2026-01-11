import { useDownloads } from '../context/DownloadsContext';
import MovieCard from '../components/MovieCard';
import './Favorites.css'; // Reuse Favorites styles

const Downloads = () => {
    const { downloadsList } = useDownloads();

    return (
        <div className="favorites-page container">
            <h1>Downloads</h1>

            {downloadsList.length === 0 ? (
                <div className="empty-state">
                    <p>No downloads yet.</p>
                    <p>Download movies to watch offline!</p>
                </div>
            ) : (
                <div className="movies-grid">
                    {downloadsList.map(movie => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Downloads;
