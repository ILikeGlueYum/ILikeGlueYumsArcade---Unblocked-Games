
import React, { useState } from 'react';

const GameView = ({ game, onClose }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = () => {
    const iframe = document.getElementById('game-iframe');
    if (iframe) {
      if (!document.fullscreenElement) {
        iframe.requestFullscreen().catch(err => {
          console.error(`Error attempting to enable full-screen mode: ${err.message}`);
        });
      } else {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950 flex flex-col">
      {/* Game Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-slate-800 bg-slate-900">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <i className="fas fa-arrow-left"></i>
          </button>
          <div>
            <h2 className="text-xl font-bold text-white leading-none">{game.title}</h2>
            <span className="text-xs text-slate-500 uppercase tracking-widest">{game.category}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleFullscreen}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700"
          >
            <i className="fas fa-expand"></i>
            <span className="hidden sm:inline">Fullscreen</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-lg shadow-indigo-600/20">
            <i className="fas fa-heart"></i>
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 bg-black relative flex items-center justify-center overflow-hidden">
        <iframe
          id="game-iframe"
          src={game.iframeUrl}
          title={game.title}
          className="w-full h-full border-none"
          allow="fullscreen; autoplay; encrypted-media"
        ></iframe>
      </div>

      {/* Info Footer */}
      <div className="bg-slate-900 border-t border-slate-800 p-6 hidden lg:block">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start justify-between gap-8">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">About {game.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {game.description}
              </p>
            </div>
            <div className="flex-shrink-0 grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <div className="text-yellow-500 text-lg font-bold">{game.rating}</div>
                <div className="text-xs text-slate-500 uppercase">Rating</div>
              </div>
              <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
                <div className="text-indigo-400 text-lg font-bold">{game.plays}</div>
                <div className="text-xs text-slate-500 uppercase">Plays</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameView;
