import axios from 'axios';

const api = axios.create({
  baseURL: 'https://your-api-url.com/api', // change as needed
});

export default api;
