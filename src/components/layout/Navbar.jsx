import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, Search } from "lucide-react";
import BrandMark from "@/components/common/BrandMark";
import { useTheme } from "@/hooks/useTheme";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

export default function Navbar({ onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-10 bg-bg border-b border-line">
      <div className="wrap flex items-center justify-between py-3">
        <Link to="/" aria-label="Home" className="text-2xl">
          <BrandMark />
        </Link>
        <nav className="hidden md:flex gap-6">
          <NavLinks />
        </nav>
        <div className="flex">
          <button
            className="p-3 cursor-pointer flex items-center gap-2"
            aria-label="Command palette (Ctrl or Cmd K)"
            onClick={onOpenPalette}
          >
            <Search size={18} />
            <kbd className="hidden lg:inline font-mono text-xs text-mute">
              Ctrl/⌘ K
            </kbd>
          </button>
          <button
            className="p-3 cursor-pointer"
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="p-3 md:hidden"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} />
    </header>
  );
}
