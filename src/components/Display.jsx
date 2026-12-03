import React, { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import DisplayHome from './DisplayHome';
import DisplayAlbum from './DisplayAlbum';
import { albumsData } from '../assets/assets';

const Display = () => {
  const displayRef = useRef(null);
  const location = useLocation();
  const match = location.pathname.match(/\/album\/(\d+)/);
  const albumId = match ? Number(match[1]) : -1;
  const bgColor = albumsData[albumId]?.bgColor;

  useEffect(() => {
    if (!displayRef.current) return;
    displayRef.current.style.background = bgColor
      ? `linear-gradient(${bgColor}, #121212)`
      : '#121212';
  }, [bgColor]);

  return (
    <div ref={displayRef} className="m-2 w-full overflow-auto rounded bg-[#121212] px-6 pt-4 text-white lg:ml-0 lg:w-[75%]">
      <Routes>
        <Route path="/" element={<DisplayHome />} />
        <Route path="/album/:id" element={<DisplayAlbum />} />
      </Routes>
    </div>
  );
};

export default Display;
