import { Link, useLocation } from "@tanstack/react-router";
import { Activity, User } from "lucide-react";

const navLinks = [
  { label: "Dashboard", to: "/" },
  { label: "Predict Now", to: "/" },
  { label: "Research", to: "/research" },
  { label: "Data Analysis", to: "/data-analysis" },
  { label: "About Us", to: "/about" },
];

export function Header() {
  const location = useLocation();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-6"
      style={{ background: "oklch(0.33 0.065 210)" }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 min-w-fit">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "oklch(0.50 0.09 205)" }}
        >
          <Activity className="w-5 h-5 text-white" />
        </div>
        <div className="leading-tight">
          <div className="text-white font-bold text-lg tracking-tight">
            GlucoPredict
          </div>
          <div className="text-white/60 text-[10px] -mt-0.5">
            Diabetes Prediction System
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav
        className="flex items-center gap-1 ml-8 flex-1"
        aria-label="Main navigation"
      >
        {navLinks.map((link) => {
          const isActive =
            location.pathname === link.to ||
            (link.to !== "/" && location.pathname.startsWith(link.to));
          return (
            <Link
              key={link.label}
              to={link.to}
              data-ocid={`nav.${link.label.toLowerCase().replace(/ /g, "_")}.link`}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                isActive
                  ? "bg-white/20 text-white"
                  : "text-white/75 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
          style={{ background: "oklch(0.50 0.09 205)" }}
        >
          <User className="w-3.5 h-3.5" />
        </div>
        <span className="text-white text-xs font-medium">
          Dr. Alisha Sharma, MD
        </span>
      </div>
    </header>
  );
}
