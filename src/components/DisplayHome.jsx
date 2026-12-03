import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { albumsData } from "../assets/assets";
import AlbumItem from "./AlbumItem";
import SongItem from "./SongItem";
// import { searchSongs } from '../api/youtube';
import { searchSongs } from "../api/audius";

const DisplayHome = () => {
  const [songs, setSongs] = useState([]);
  const [query, setQuery] = useState("Hindi hit songs");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSongs = async (searchTerm) => {
    setLoading(true);
    setError("");
    try {
      const results = await searchSongs(searchTerm);
      setSongs(results);
      if (!results.length)
        setError("No playable results found. Try another search.");
    } catch (err) {
      setError(err.message || "Could not load songs.");
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSongs("Hindi hit songs");
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    if (query.trim()) loadSongs(query.trim());
  };

  return (
    <>
      <Navbar />
      <form onSubmit={handleSearch} className="mt-6 flex flex-wrap gap-2">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Hindi, Kannada, Telugu songs..."
          className="min-w-0 flex-1 rounded-full bg-[#242424] px-5 py-3 text-white outline-none focus:ring-2 focus:ring-green-500"
          aria-label="Search songs"
        />
        <button
          className="rounded-full bg-green-500 px-6 py-3 font-semibold text-black hover:bg-green-400"
          type="submit"
        >
          Search
        </button>
      </form>

      <div className="mb-6">
        <h1 className="my-5 text-2xl font-bold">Featured Charts</h1>
        <div className="flex gap-2 overflow-x-auto">
          {albumsData.map((item) => (
            <AlbumItem
              key={item.id}
              name={item.name}
              desc={item.desc}
              id={item.id}
              image={item.image}
            />
          ))}
        </div>
      </div>

      <section className="mb-6">
        {/* <h1 className="my-5 text-2xl font-bold">Songs from YouTube</h1> */}
        <h1 className="my-5 text-2xl font-bold">Discover Songs</h1>
        {loading && <p className="text-slate-300">Searching songs...</p>}
        {error && (
          <p role="alert" className="mb-4 text-amber-300">
            {error}
          </p>
        )}
        {!loading && songs.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-3">
            {songs.map((song) => (
              <SongItem key={song.id} track={song} songs={songs} />
            ))}
          </div>
        )}
        <p className="mt-2 text-xs text-slate-500">
          Playback is provided by the official YouTube embedded player. Some
          videos may not be available for embedding.
        </p>
      </section>
    </>
  );
};

export default DisplayHome;
