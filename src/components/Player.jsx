import React, { useContext } from 'react';
import { PlayerContext } from '../context/PlayerContext';

const Player = () => {
  const { track, previous, next } = useContext(PlayerContext);

  return (
    <footer className="min-h-[190px] border-t border-[#282828] bg-black px-4 py-3 text-white">
      {track ? (
        <div className="mx-auto flex h-full max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex w-full min-w-0 items-center gap-3 sm:max-w-[260px]">
            <img className="h-12 w-12 rounded object-cover" src={track.image} alt="" />
            <div className="min-w-0">
              <p className="truncate font-semibold">{track.name}</p>
              <p className="truncate text-sm text-slate-400">{track.desc}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={previous} className="rounded-full bg-[#242424] px-4 py-2 hover:bg-[#383838]" aria-label="Previous song">⏮</button>
            <span className="text-sm text-slate-300">Use YouTube controls to play or pause</span>
            <button onClick={next} className="rounded-full bg-[#242424] px-4 py-2 hover:bg-[#383838]" aria-label="Next song">⏭</button>
          </div>

          <div className="w-full max-w-[320px] overflow-hidden rounded-lg sm:w-[320px]">
            <iframe
              key={track.id}
              width="320"
              height="180"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(track.id)}?autoplay=1&controls=1&rel=0&playsinline=1`}
              title={`YouTube player: ${track.name}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="aspect-video w-full"
            />
          </div>
        </div>
      ) : (
        <div className="flex h-full min-h-[160px] items-center justify-center text-center text-slate-400">
          Search and select a song to start listening
        </div>
      )}
    </footer>
  );
};

export default Player;
