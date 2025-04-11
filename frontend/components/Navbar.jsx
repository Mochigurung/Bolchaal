
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <div className="logo-icon">💬</div>
                    <span className="logo-text">Bolchaal</span>
                </Link>

                <div className="navbar-menu">
                    <a href="#features" className="nav-link">Features</a>
                    <a href="#how-it-works" className="nav-link">How It Works</a>
                    <a href="#pricing" className="nav-link">Pricing</a>
                    <button onClick={() => navigate('/login')} className="btn-outline">
                        Login
                    </button>
                    <button onClick={() => navigate('/signup')} className="btn-primary">
                        Get Started
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

