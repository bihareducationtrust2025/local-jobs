import { Facebook, Twitter, Instagram, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="w-full border-t bg-muted/50 mt-auto">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary">LocalJobs</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Find the best local job opportunities in your district. Connect with employers and
              start your career journey today.
            </p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/bharatmyst_?igsh=ZDI5ZHE2aHh6MWVq" className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition">
                <Facebook className="h-4 w-4 text-primary" />
              </a>
              <a href="https://www.instagram.com/bharatmyst_?igsh=ZDI5ZHE2aHh6MWVq" className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition">
                <Twitter className="h-4 w-4 text-primary" />
              </a>
              <a href="https://www.instagram.com/bharatmyst_?igsh=ZDI5ZHE2aHh6MWVq" className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition">
                <Instagram className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/districts" className="text-muted-foreground hover:text-primary transition">
                  Browse Districts
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="text-muted-foreground hover:text-primary transition">
                  All Jobs
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-muted-foreground hover:text-primary transition">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>sofiyakhan@gmail.com</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 9508432536</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 LocalJobs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
