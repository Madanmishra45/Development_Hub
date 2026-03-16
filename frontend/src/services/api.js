import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api/',
  withCredentials: true,
});

export const getGitHubStats = () => API.get('github/');
export const getSpotifyStats = () => API.get('spotify/');
export const getWeatherStats = () => API.get('weather/');
export const getTwitterStats = () => API.get('twitter/');
export const getProductivityStats = () => API.get('productivity/');
export const getRecentActivity = () => API.get('activity/');
export const spotifyControl = (action) => API.post('spotify/control/', { action });
export const spotifyLogin = () => API.get('spotify/login/');

export default API;
