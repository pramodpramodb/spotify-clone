import React, { useContext } from 'react';
import { PlayerContext } from '../context/PlayerContext';

const SongItem = ({ track, songs }) => {
  const { playTrack, currentIndex, queue } = useContext(PlayerContext);
  const isPlaying = queue[currentIndex]?.id === track.id;

  return (
    <button
      type="button"
      onClick={() => playTrack(track, songs)}
      className={`min-w-[180px] max-w-[180px] text-left p-3 rounded-lg cursor-pointer transition-colors ${isPlaying ? 'bg-[#ffffff30]' : 'hover:bg-[#ffffff20]'}`}
      aria-label={`Play ${track.name}`}
    >
      <img className="rounded-md w-full aspect-square object-cover" src={track.image} alt={track.name} loading="lazy" />
      <p className="font-bold mt-3 mb-1 line-clamp-2">{track.name}</p>
      <p className="text-slate-300 text-sm line-clamp-1">{track.desc}</p>
    </button>
  );
};

export default SongItem;
