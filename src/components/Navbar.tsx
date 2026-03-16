import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, User, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/popular", label: "Popular" },
    { to: "/movies", label: "Movies" },
    { to: "/top-rated", label: "Top Rated" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[90] transition-all duration-500 ${
        scrolled ? "nav-glass" : "nav-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-3">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <h1 className="text-primary text-2xl md:text-3xl font-black tracking-display">
            NXTFLIX
          </h1>
        </Link>

        {/* Nav links - hidden on mobile */}
        <div className="hidden md:flex items-center gap-6 ml-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors duration-200 ${
                location.pathname === link.to
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center gap-2 animate-fade-in">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Titles, people, genres"
                autoFocus
                className="bg-secondary/80 border border-border px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground outline-none w-40 md:w-64 rounded-sm"
              />
              <button
                type="button"
                onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={18} />
              </button>
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="text-foreground hover:text-primary transition-colors"
            >
              <Search size={20} />
            </button>
          )}
          <button className="text-foreground hover:text-primary transition-colors">
            <User size={20} />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="flex md:hidden items-center gap-4 px-4 pb-2 overflow-x-auto">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`text-xs font-medium whitespace-nowrap transition-colors ${
              location.pathname === link.to
                ? "text-foreground"
                : "text-muted-foreground"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
