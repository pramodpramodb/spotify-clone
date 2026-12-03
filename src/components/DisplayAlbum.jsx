import React, { useContext, useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";
import { albumsData, assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";
// import { searchSongs } from '../api/youtube';
import { searchSongs } from "../api/audius";

const DisplayAlbum = () => {
  const { id } = useParams();
  const albumData = albumsData[Number(id)];
  const { playTrack } = useContext(PlayerContext);
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    if (!albumData) return;
    searchSongs(albumData.name)
      .then(setSongs)
      .catch((error) => console.error("Could not load chart:", error));
  }, [albumData]);

  if (!albumData)
    return (
      <>
        <Navbar />
        <p className="mt-8">Playlist not found.</p>
      </>
    );

  return (
    <>
      <Navbar />
      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end">
        <img
          className="w-48 rounded"
          src={albumData.image}
          alt={albumData.name}
        />
        <div className="flex flex-col">
          <p>Playlist search</p>
          <h2 className="mb-4 text-5xl font-bold md:text-7xl">
            {albumData.name}
          </h2>
          <h4>{albumData.desc}</h4>
          {/* <p className="mt-2 text-sm text-slate-300">Results from YouTube</p> */}
          <p className="mt-2 text-sm text-slate-300">Results from Audius</p>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-[1fr_auto] gap-4 border-b border-[#ffffff30] pb-3 text-[#a7a7a7]">
        <p>Title</p>
        <img className="m-auto w-4" src={assets.clock_icon} alt="" />
      </div>
      {songs.map((song, index) => (
        <button
          key={song.id}
          onClick={() => playTrack(song, songs)}
          className="grid w-full grid-cols-[1fr_auto] items-center gap-4 rounded p-2 text-left hover:bg-[#ffffff2b]"
        >
          <span className="flex min-w-0 items-center gap-4">
            <span className="text-slate-400">{index + 1}</span>
            <img
              className="h-10 w-10 rounded object-cover"
              src={song.image}
              alt=""
            />
            <span className="min-w-0">
              <span className="block truncate text-white">{song.name}</span>
              <span className="block truncate text-sm text-slate-400">
                {song.desc}
              </span>
            </span>
          </span>
          <span className="text-sm text-slate-400">▶</span>
        </button>
      ))}
      {!songs.length && (
        <p className="mt-5 text-slate-400">Loading chart songs...</p>
      )}
    </>
  );
};

export default DisplayAlbum;
