import { useState, useEffect } from 'react';
import { searchMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import './Home.css';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('Batman'); // Default search
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);

    useEffect(() => {
        const fetchMovies = async () => {
            setLoading(true);
            setError(null);
            const data = await searchMovies(searchTerm, page);
            if (data.Error) {
                setError(data.Error);
                setMovies([]);
            } else {
                setMovies(data.Search);
                setTotalResults(parseInt(data.totalResults, 10));
            }
            setLoading(false);
        };

        fetchMovies();
    }, [searchTerm, page]);

    const handleSearch = (term) => {
        setSearchTerm(term);
        setPage(1);
    };

    const handleNext = () => {
        if (page * 10 < totalResults) {
            setPage(prev => prev + 1);
            window.scrollTo(0, 0);
        }
    };

    const handlePrev = () => {
        if (page > 1) {
            setPage(prev => prev - 1);
            window.scrollTo(0, 0);
        }
    };

    return (
        <div className="home-page container">
            <SearchBar onSearch={handleSearch} />

            {loading && <Loader />}

            {error && <div className="error-message">{error}</div>}

            {!loading && !error && (
                <>
                    <div className="movies-grid">
                        {movies.map(movie => (
                            <MovieCard key={movie.imdbID} movie={movie} />
                        ))}
                    </div>

                    {movies.length > 0 && (
                        <div className="pagination">
                            <button onClick={handlePrev} disabled={page === 1}>Previous</button>
                            <span>Page {page}</span>
                            <button onClick={handleNext} disabled={page * 10 >= totalResults}>Next</button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Home;
