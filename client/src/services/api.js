import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL !== undefined
    ? import.meta.env.VITE_API_URL
    : import.meta.env.MODE === 'production'
    ? ''
    : 'http://localhost:5000';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

export const generateStudyMaterial = async (topic, difficulty, cards, signal) => {
  const res = await client.post('/api/generate', { topic, difficulty, cards }, { signal });
  return res.data;
};
