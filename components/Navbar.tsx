import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plane, CalendarRange, BarChart3, Home } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const linkClass = (path: string) =>
    `flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
      isActive(path)
        ? 'bg-white text-indigo-600 shadow-lg scale-105 font-semibold'
        : 'text-white hover:bg-white/10 hover:shadow-md'
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-6xl mx-auto bg-black/30 backdrop-blur-md rounded-2xl px-6 py-3 flex justify-between items-center shadow-xl border border-white/10">
        <Link to="/" className="text-xl font-bold text-white flex items-center gap-2">
          <span>🏔️</span> <span className="hidden sm:inline">SnowyHoneymoon</span>
        </Link>
        
        <div className="flex gap-2 sm:gap-4">
          <Link to="/" className={linkClass('/')}>
            <Home size={18} />
            <span className="hidden md:inline">Destinations</span>
          </Link>
          <Link to="/compare" className={linkClass('/compare')}>
            <BarChart3 size={18} />
            <span className="hidden md:inline">Compare</span>
          </Link>
          <Link to="/planner" className={linkClass('/planner')}>
            <CalendarRange size={18} />
            <span className="hidden md:inline">Planner</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}