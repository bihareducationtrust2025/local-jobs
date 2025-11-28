import { Link } from "react-router-dom";
import { Briefcase, Menu, Search } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Briefcase className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            LocalJobs
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium hover:text-primary transition">
            Home
          </Link>
          <Link to="/districts" className="text-sm font-medium hover:text-primary transition">
            Districts
          </Link>
          <Link to="/jobs" className="text-sm font-medium hover:text-primary transition">
            All Jobs
          </Link>
          <Link to="/admin" className="text-sm font-medium hover:text-primary transition">
            Admin
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t bg-background p-4">
          <nav className="flex flex-col gap-3">
            <Link
              to="/"
              className="text-sm font-medium hover:text-primary transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/districts"
              className="text-sm font-medium hover:text-primary transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Districts
            </Link>
            <Link
              to="/jobs"
              className="text-sm font-medium hover:text-primary transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              All Jobs
            </Link>
            <Link
              to="/admin"
              className="text-sm font-medium hover:text-primary transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Admin
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
