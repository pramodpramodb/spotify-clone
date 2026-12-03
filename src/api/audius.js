
const API_URL = "https://api.audius.co/v1";

export async function searchSongs(query) {
  const params = new URLSearchParams({
    query,
    limit: "20",
    app_name: "spotify_clone",
  });

  const response = await fetch(
    `${API_URL}/tracks/search?${params}`
  );

  if (!response.ok) {
    throw new Error("Audius search failed");
  }

  const result = await response.json();

  return (result.data || [])
    .filter(
      (track) =>
        track.is_streamable &&
        !track.is_stream_gated &&
        track.stream?.url
    )
    .map((track) => ({
      id: track.id,
      name: track.title,
      desc: track.user?.name || "Unknown artist",
      image:
        track.artwork?.["480x480"] ||
        track.artwork?.["150x150"] ||
        "",
      duration: track.duration,
      streamUrl: track.stream.url,
      source: "audius",
    }));
}
