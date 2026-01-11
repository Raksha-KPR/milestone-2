import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
    const { darkMode, toggleTheme } = useTheme();

    return (
        <nav className={`navbar ${darkMode ? 'dark' : 'light'}`}>
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <h1>MovieApp</h1>
                </Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/favorites">Favorites</Link>
                    <Link to="/watch-later">Watch Later</Link>
                    <Link to="/downloads">Downloads</Link>
                    <Link to="/profile">Profile</Link>
                    <button onClick={toggleTheme} className="theme-toggle">
                        {darkMode ? '☀️' : '🌙'}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
