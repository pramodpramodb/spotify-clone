// const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
// const API_URL = 'https://www.googleapis.com/youtube/v3/search';

// export async function searchSongs(query) {
//   if (!API_KEY) {
//     throw new Error('YouTube API key is missing. Add VITE_YOUTUBE_API_KEY to your .env file.');
//   }

//   const params = new URLSearchParams({
//     part: 'snippet',
//     q: query,
//     type: 'video',
//     videoEmbeddable: 'true',
//     videoSyndicated: 'true',
//     maxResults: '20',
//     regionCode: 'IN',
//     relevanceLanguage: 'en',
//     safeSearch: 'moderate',
//     key: API_KEY,
//   });

//   const response = await fetch(`${API_URL}?${params.toString()}`);
//   const data = await response.json();

//   if (!response.ok) {
//     const message = data?.error?.message || 'YouTube search failed.';
//     throw new Error(message);
//   }

//   return (data.items || [])
//     .filter((item) => item.id?.videoId)
//     .map((item) => ({
//       id: item.id.videoId,
//       name: item.snippet.title,
//       desc: item.snippet.channelTitle,
//       image:
//         item.snippet.thumbnails?.high?.url ||
//         item.snippet.thumbnails?.medium?.url ||
//         item.snippet.thumbnails?.default?.url,
//       publishedAt: item.snippet.publishedAt,
//     }));
// }
