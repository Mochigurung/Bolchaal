import { useNavigate, useLocation } from "react-router-dom";
import {
    LayoutDashboard, MessageSquare, User,
    Gamepad2, LogOut, BookOpen
} from "lucide-react";
import "../styles/Sidebar.css";

const NAV_ITEMS = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Chat", icon: MessageSquare, path: "/dashboard" },
    { label: "Games", icon: Gamepad2, path: "/game" },
    { label: "Profile", icon: User, path: "/profile" },
];

export default function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="sidebar">
            {/* Logo */}
            <div className="sidebar__logo">
                <div className="sidebar__logo-icon">
                    <BookOpen size={18} color="white" />
                </div>
                <span>Bolchaal</span>
            </div>

            {/* Nav */}
            <nav className="sidebar__nav">
                {NAV_ITEMS.map(({ label, icon: Icon, path }) => {
                    const isActive = location.pathname === path;
                    return (
                        <button
                            key={label}
                            className={`sidebar__nav-btn ${isActive ? "active" : ""}`}
                            onClick={() => navigate(path)}
                        >
                            <Icon size={18} />
                            <span>{label}</span>
                            {isActive && <span className="sidebar__active-dot" />}
                        </button>
                    );
                })}
            </nav>

            {/* Bottom section */}
            <div className="sidebar__bottom">
                <div className="sidebar__divider" />
                <button className="sidebar__nav-btn sidebar__logout-btn" onClick={handleLogout}>
                    <LogOut size={18} />
                    <span>Log out</span>
                </button>
            </div>
        </div>
    );
}