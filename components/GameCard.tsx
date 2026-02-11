
import React from 'react';

// Added interface for GameCard props to fix type error in App.tsx where 'key' was not recognized
interface GameCardProps {
  game: any;
  onClick: (game: any) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onClick }) => {
  return (
    <div 
      onClick={() => onClick(game)}
      className="group bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-indigo-500/50 transition-all cursor-pointer transform hover:-translate-y-1 shadow-lg"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={game.thumbnail} 
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold shadow-xl">
            PLAY NOW
          </button>
        </div>
        <div className="absolute top-2 right-2 px-2 py-1 bg-slate-900/80 backdrop-blur-sm rounded text-[10px] font-bold text-indigo-400 uppercase tracking-wider border border-indigo-500/20">
          {game.category}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-slate-100 truncate flex-1 mr-2">{game.title}</h3>
          <div className="flex items-center text-yellow-500 text-sm">
            <i className="fas fa-star mr-1"></i>
            <span>{game.rating}</span>
          </div>
        </div>
        <div className="flex items-center text-xs text-slate-500">
          <i className="fas fa-play-circle mr-1"></i>
          {game.plays} plays
        </div>
      </div>
    </div>
  );
};

export default GameCard;
