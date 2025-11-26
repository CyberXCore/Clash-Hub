import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AllGames from "./pages/AllGames";
import GameDetails from "./pages/GameDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyProfile from "./pages/MyProfile";
import UpdateProfile from "./pages/UpdateProfile";
import NotFound from "./pages/NotFound";
import ForgetPassword from "./pages/ForgetPassword";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import gamesData from "./data/games.json";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

//dynamic title
const DynamicTitle = () => {
  const location = useLocation();
  useEffect(() => {
    const base = "ClashHub 🎮";
    if (location.pathname.startsWith("/game/")) {
      const id = location.pathname.split("/")[2];
      const game = gamesData.find((g) => String(g.id) === String(id));
      document.title = game ? `${game.title} | ${base}` : `Game Not Found | ${base}`;
    } else {
      const routes = {
        "/": `Home | ${base}`,
        "/all-games": `All Games | ${base}`,
        "/login": `Login | ${base}`,
        "/register": `Register | ${base}`,
        "/my-profile": `My Profile | ${base}`,
        "/update-profile": `Update Profile | ${base}`,
        "/forget-password": `Reset Password | ${base}`,
      };
      document.title = routes[location.pathname] || `404 Not Found | ${base}`;
    }
  }, [location]);
  return null;
};

// Loader
const PageLoader = () => (
  <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
    <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Track route change
const RouteChangeTracker = ({ children }) => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [location]);
  return (
    <>
      {loading && <PageLoader />}
      {children}
    </>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      toast.success("Logged out successfully!");
    } catch (err) {
      toast.error("Logout failed: " + err.message);
      console.error(err);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-yellow-400 text-2xl">Loading...</div>;

  return (
    <Router>
      <DynamicTitle />
      <RouteChangeTracker>
        <Navbar user={user} logout={logout} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/all-games" element={<AllGames />} />
          <Route path="/game/:id" element={<GameDetails user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route path="/my-profile" element={<MyProfile user={user} setUser={setUser} />} />
          <Route path="/update-profile" element={<UpdateProfile user={user} setUser={setUser} />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <ToastContainer position="top-right" autoClose={3000} newestOnTop closeOnClick draggable pauseOnHover theme="light" />
      </RouteChangeTracker>
    </Router>
  );
}

export default App;
