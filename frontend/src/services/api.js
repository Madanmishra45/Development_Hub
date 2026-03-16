import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api/',
});

export const getGitHubStats = () => API.get('github/');
export const getSpotifyStats = () => API.get('spotify/');
export const getWeatherStats = () => API.get('weather/');
export const getTwitterStats = () => API.get('twitter/');
export const getProductivityStats = () => API.get('productivity/');
export const getRecentActivity = () => API.get('activity/');

export default API;
