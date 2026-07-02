export const ENV = {
  mockApiBaseUrl: import.meta.env.VITE_MOCK_API_BASE_URL,
  spotifyEmbedBaseUrl: import.meta.env.VITE_SPOTIFY_EMBED_BASE_URL,
  spotifyImageBaseUrl: import.meta.env.VITE_SPOTIFY_IMAGE_BASE_URL,
  heroImageUrl: import.meta.env.VITE_HERO_IMAGE_URL,
};

export const spotifyTrackUrl = (trackId) => `${ENV.spotifyEmbedBaseUrl}/${trackId}`;
export const spotifyImageUrl = (imageId) => `${ENV.spotifyImageBaseUrl}/${imageId}`;
