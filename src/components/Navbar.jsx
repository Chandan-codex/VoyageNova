import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
            VN
          </span>
          <span>VoyageNova</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <button
            type="button"
            onClick={toggleTheme}
            className="hidden rounded-full border border-border px-2 py-1 text-xs text-muted-foreground hover:bg-muted sm:inline-flex"
          >
            {theme === "dark" ? "Light" : "Dark"} mode
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-xs text-muted-foreground hover:bg-muted sm:hidden"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <Link
            to="/create-trip"
            className="rounded-full bg-indigo-600 px-3 py-1.5 font-medium text-white hover:bg-indigo-700"
          >
            + Create Trip
          </Link>
          {user ? (
            <>
              <Link
                to="/my-trips"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                My Trips
              </Link>
              <button
                type="button"
                onClick={logout}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

