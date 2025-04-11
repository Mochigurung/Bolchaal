import { useNavigate } from "react-router-dom";
import "../styles/Header.css";

export default function Header() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="header">
            <h2 className="header__title">Bolchaal AI Tutor</h2>

            <button
                onClick={handleLogout}
                className="header__logout-btn"
            >
                Logout
            </button>
        </div>
    );
}