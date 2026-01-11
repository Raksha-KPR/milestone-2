import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/welcome');
    };

    if (!user) return null;

    return (
        <div className="profile-page container">
            <div className="profile-card">
                <div className="profile-header">
                    <div className="avatar">
                        {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <h2>{user.name}</h2>
                    <p>{user.email}</p>
                </div>

                <div className="profile-actions">
                    <button className="logout-btn" onClick={handleLogout}>
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
