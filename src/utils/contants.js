const GOOGLE_API_KEY = "AIzaSyAysuZJNwVwNcx2xTTm2dQAgOTjuITOBQg";

export const YOUTUBE_VIDEOS_API = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=US&key=${GOOGLE_API_KEY}`;

// Authorization: Bearer [YOUR_ACCESS_TOKEN]
// Accept: application/json

export const YOUTUBE_SEARCH_API = `http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=`;


export const OFFSET_LIVE_CHAT = 25;
