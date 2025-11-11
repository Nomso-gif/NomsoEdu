import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import Button from "./Button";
import { Link } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white px-6 py-6 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="text-2xl font-semibold"
          style={{ fontFamily: '"Poetsen One", sans-serif' }}
        >
          NomsoEdu
        </Link>
        <nav
          className="hidden lg:flex gap-4"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          <Link to="/" className="font-extrabold">
            Home
          </Link>
          <Link to="/courses" className="font-semibold">
            Courses
          </Link>
          <Link to="/enrollment" className="font-semibold">
            Enrollment
          </Link>
          <Link to="/contact" className="font-semibold">
            Contact
          </Link>
        </nav>
        <div className="hidden lg:flex gap-2 items-center">
          {user ? (
            <>
              <span>Welcome, {user.firstName}</span>
              <Button
                text="Logout"
                className="bg-red-600 text-white !rounded-full"
                onClick={logout}
              />
            </>
          ) : (
            <>
              <Link to="/login">
                <Button
                  text="Log in"
                  className="border-2 border-cyan-600 !rounded-full"
                />
              </Link>
              <Link to="/register">
                <Button
                  text="Sign Up"
                  className="bg-cyan-600 text-white !rounded-full"
                />
              </Link>
            </>
          )}
        </div>
        <div className="block lg:hidden">
          <FontAwesomeIcon
            icon={menuOpen ? faTimes : faBars}
            className="text-2xl cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          />
        </div>
      </div>
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-md rounded-b-xl absolute top-[64px] left-0 w-[300px] px-6 py-4 flex flex-col gap-3">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/courses" onClick={() => setMenuOpen(false)}>
            Courses
          </Link>
          <Link to="/enrollment" onClick={() => setMenuOpen(false)}>
            Enrollment
          </Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
          {user ? (
            <Button text="Logout" onClick={logout} />
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/register">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
