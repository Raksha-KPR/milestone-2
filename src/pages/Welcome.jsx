import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Welcome.css';

const Welcome = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            login({ email, name: name || 'User' });
            navigate('/');
        }
    };

    return (
        <div className="welcome-page">
            <div className="welcome-content">
                <h1>Unlimited movies, TV shows, and more</h1>
                <h2>Watch anywhere. Cancel anytime.</h2>
                <p>Ready to watch? Enter your email to create or restart your membership.</p>

                {!isSignUp ? (
                    <div className="get-started-form">
                        <input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button onClick={() => setIsSignUp(true)}>Get Started &gt;</button>
                    </div>
                ) : (
                    <form className="signup-form" onSubmit={handleSubmit}>
                        <h3>Finish setting up your account</h3>
                        <input
                            type="text"
                            placeholder="Your Name (Optional)"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit">Start Watching</button>
                        <button type="button" className="text-btn" onClick={() => setIsSignUp(false)}>Back</button>
                    </form>
                )}
            </div>
            <div className="hero-overlay"></div>
        </div>
    );
};

export default Welcome;
