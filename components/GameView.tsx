
import React from 'react';

// Define interface for GameView props to ensure type safety
interface GameViewProps {
  game: any;
  onClose: () => void;
}

const GameView: React.FC<GameViewProps> = ({ game, onClose }) => {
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
            <span>Fullscreen</span>
          </button>
        </div>
      </div>

      <div className="flex-1 bg-black relative flex items-center justify-center overflow-hidden">
        <iframe
          id="game-iframe"
          src={game.iframeUrl}
          title={game.title}
          className="w-full h-full border-none"
          allow="fullscreen; autoplay; encrypted-media"
        ></iframe>
      </div>
    </div>
  );
};

export default GameView;
