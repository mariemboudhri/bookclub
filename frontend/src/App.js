// frontend/src/App.js
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import Welcome from "./components/Welcome";
import Profile from "./components/Profile";
import AdminPanel from "./components/AdminPanel";
import Logout from "./components/Logout";

function App() {
  const location = useLocation();

  // Masque la navbar sur login, register, logout
  const hideNavbar = ["/login", "/register", "/logout"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </>
  );
}

export default App;