
import React from 'react';

const Navbar = ({ onSearch, searchQuery, onReset }) => {
  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div 
          onClick={onReset}
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <i className="fas fa-gamepad text-xl text-white"></i>
          </div>
          <span className="text-xl font-bold tracking-tight text-white uppercase">
            ILikeGlueYums<span className="text-indigo-500">Arcade</span>
          </span>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input
            type="text"
            placeholder="Search for games..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-slate-800 text-slate-200 pl-10 pr-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-500"
          />
        </div>

        {/* Links/Profile */}
        <div className="flex items-center gap-6">
          <button className="text-slate-400 hover:text-white transition-colors">
            <i className="fas fa-heart mr-2"></i>
            Favorites
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-600/20">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
