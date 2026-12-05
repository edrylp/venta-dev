import { Link, useLocation, useNavigate } from "react-router";
import { FiPlus } from "react-icons/fi";
import { useAuthStore } from "../store/authStore";
import Button from "./Button";
import SearchBar from "./SearchBar";
import Navlink from "./Navlink";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = useAuthStore((s) => s.token);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const isLoggedIn = Boolean(token);
  const isAdmin = user?.role === "admin";

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      // Leave the page even if logout fails
      navigate("/");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-300 bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-3">
        {/* Logo */}
        <Link
          to="/"
          className="order-1 inline-flex items-center gap-2 rounded-lg py-1 pr-1 text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <span className="text-4xl font-poiret font-extrabold leading-none">
            venta
          </span>
        </Link>

        {/* Search: second row on mobile, next to the logo on desktop */}
        <div className="order-4 w-full md:order-3 md:w-auto md:max-w-lg md:flex-1">
          <SearchBar />
        </div>

        {/* Right side */}
        <div className="order-3 ml-auto flex items-center gap-2 text-sm sm:gap-5 sm:text-base md:order-4">
          {isLoggedIn ? (
            <>
              {isAdmin ? (
                <>
                  <Navlink to="/admin">Review</Navlink>
                  <Button
                    variant="ghost"
                    onClick={handleLogout}
                    className="px-0 sm:px-0"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Navlink to="/my-listings">My Listings</Navlink>
                  <Navlink to="/inbox">Inbox</Navlink>
                  <Button
                    variant="ghost"
                    onClick={handleLogout}
                    className="px-0 sm:px-0"
                  >
                    Logout
                  </Button>
                </>
              )}
            </>
          ) : (
            <Navlink to="/login" state={{ from: location }}>
              Login
            </Navlink>
          )}

          {/* Guests are redirected to /login */}
          <Button
            to="/login"
            state={{ from: "/listings/new" }}
            variant="accent"
            aria-label="List an item"
          >
            <FiPlus className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">List an item</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
