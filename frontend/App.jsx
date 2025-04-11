// App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import './styles/bolchaal.css';
import SetupPreferences from "./pages/SetupPreferences";

import Profile from "./pages/Profile";
import Game from "./pages/Game";

function App() {
    const token = localStorage.getItem("token"); // check if user is logged in

    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected Route */}
                <Route
                    path="/dashboard"
                    element={token ? <Dashboard /> : <Navigate to="/login" />}
                />
                <Route path="/setup-preferences" element={<SetupPreferences />} />


                {/* Catch-all Route */}
                <Route path="*" element={<Navigate to="/" />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/game" element={token ? <Game /> : <Navigate to="/login" />} />
            </Routes>
        </Router>
    );
}

export default App;
