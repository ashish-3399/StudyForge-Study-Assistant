import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL !== undefined
    ? import.meta.env.VITE_API_URL
    : import.meta.env.MODE === 'production'
    ? ''
    : 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30-second timeout
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Calls POST /api/generate with topic, difficulty, and card count.
 * Accepts an AbortSignal for request cancellation.
 */
export const generateStudyMaterial = async (topic, difficulty, cards, signal) => {
  const response = await apiClient.post(
    '/api/generate',
    { topic, difficulty, cards },
    { signal }
  );
  return response.data;
};
