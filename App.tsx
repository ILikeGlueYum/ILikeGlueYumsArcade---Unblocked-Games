
import React, { useState, useMemo } from 'react';
import { GAMES_DATA, GameCategory } from './data/games';
import Navbar from './components/Navbar';
import GameCard from './components/GameCard';
import GameView from './components/GameView';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(GameCategory.ALL);
  // Type the state to allow null or any game object to prevent TypeScript inference issues
  const [activeGame, setActiveGame] = useState<any>(null);

  const filteredGames = useMemo(() => {
    return GAMES_DATA.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === GameCategory.ALL || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const categories = Object.values(GameCategory);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory(GameCategory.ALL);
    setActiveGame(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        onSearch={setSearchQuery} 
        searchQuery={searchQuery}
        onReset={handleReset}
      />

      {selectedCategory === GameCategory.ALL && !searchQuery && (
        <div className="relative h-96 w-full bg-slate-900 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
          <img 
            src="https://picsum.photos/seed/cyber/1920/1080" 
            alt="Hero Background"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div className="relative z-20 h-full max-w-7xl mx-auto flex flex-col justify-center px-6">
            <span className="text-indigo-400 font-bold tracking-widest text-sm uppercase mb-4 block">New & Trending</span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight max-w-2xl">
              Experience the Future of <br/>
              <span className="text-indigo-500">Unblocked Gaming.</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 max-w-xl">
              Thousands of titles, instant play, and absolutely zero restrictions. 
              Join ILikeGlueYumsArcade today and level up your leisure time.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setActiveGame(GAMES_DATA[0])}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-xl shadow-indigo-600/30 flex items-center gap-2"
              >
                <i className="fas fa-play"></i> Play Now
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium transition-all whitespace-nowrap border ${
                selectedCategory === cat
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            {searchQuery ? `Search results for "${searchQuery}"` : `${selectedCategory} Games`}
          </h2>
          <div className="text-slate-500 text-sm">
            Showing {filteredGames.length} games
          </div>
        </div>

        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map((game) => (
              <GameCard 
                key={game.id} 
                game={game} 
                onClick={(g) => setActiveGame(g)} 
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-800/20 rounded-3xl border-2 border-dashed border-slate-800">
            <h3 className="text-xl font-bold text-slate-300">No games found</h3>
            <button 
              onClick={handleReset}
              className="mt-6 text-indigo-400 hover:text-indigo-300 font-bold transition-colors underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

      <footer className="bg-slate-950 border-t border-slate-900 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-gamepad text-white text-xs"></i>
            </div>
            <span className="text-lg font-bold text-white uppercase tracking-tight">ILikeGlueYumsArcade</span>
          </div>
        </div>
      </footer>

      {activeGame && (
        <GameView 
          game={activeGame} 
          onClose={() => setActiveGame(null)} 
        />
      )}
    </div>
  );
};

export default App;
