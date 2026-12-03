import { createContext, useMemo, useState } from 'react';

export const PlayerContext = createContext(null);

const PlayerContextProvider = ({ children }) => {
  const [track, setTrack] = useState(null);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const playTrack = (song, songs = []) => {
    const list = songs.length ? songs : [song];
    const index = list.findIndex((item) => item.id === song.id);
    setQueue(list);
    setCurrentIndex(index >= 0 ? index : 0);
    setTrack(song);
  };

  const next = () => {
    if (!queue.length || currentIndex < 0) return;
    const nextIndex = (currentIndex + 1) % queue.length;
    setCurrentIndex(nextIndex);
    setTrack(queue[nextIndex]);
  };

  const previous = () => {
    if (!queue.length || currentIndex < 0) return;
    const previousIndex = (currentIndex - 1 + queue.length) % queue.length;
    setCurrentIndex(previousIndex);
    setTrack(queue[previousIndex]);
  };

  const value = useMemo(
    () => ({ track, queue, currentIndex, playTrack, next, previous }),
    [track, queue, currentIndex]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
};

export default PlayerContextProvider;
