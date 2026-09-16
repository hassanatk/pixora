import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Briefcase, LogOut, Menu, X } from "lucide-react";
import Button from "../common/Button";
import PageContainer from "./PageContainer";
import useAuth from "../../hooks/useAuth";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/#features", label: "Features" },
  { to: "/#about", label: "About" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-brand-600" : "text-slate-600 hover:text-slate-900"
    }`;

  const handleLogout = async () => {
    await signOut();
    setMobileOpen(false);
    navigate("/");
  };

  const authButtons = isAuthenticated ? (
    <>
      <Button as={Link} to="/dashboard" variant="ghost" size="sm">
        Dashboard
      </Button>
      <Button variant="secondary" size="sm" onClick={handleLogout}>
        <LogOut className="h-4 w-4" />
        Logout
      </Button>
    </>
  ) : (
    <>
      <Button as={Link} to="/login" variant="ghost" size="sm">
        Login
      </Button>
      <Button as={Link} to="/signup" size="sm">
        Get Started
      </Button>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <PageContainer>
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Briefcase className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              JobBot
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.end}
                className={linkClass}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">{authButtons}</div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-100 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? "bg-brand-50 text-brand-600"
                        : "text-slate-600 hover:bg-slate-50"
                    }`
                  }
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
              {isAuthenticated ? (
                <>
                  <Button
                    as={Link}
                    to="/dashboard"
                    variant="secondary"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    Dashboard
                  </Button>
                  <Button className="w-full" variant="secondary" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="secondary"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    Login
                  </Button>
                  <Button
                    as={Link}
                    to="/signup"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </PageContainer>
    </header>
  );
}
