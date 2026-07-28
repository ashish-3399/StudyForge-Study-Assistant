import { useState, useCallback, useRef } from 'react';
import { generateStudyMaterial } from '../services/api';

export default function useStudyMaterial() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const abortControllerRef = useRef(null);

  const generate = useCallback(async (topic, difficulty, cards) => {
    if (abortControllerRef.current) abortControllerRef.current.abort();

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const result = await generateStudyMaterial(topic, difficulty, cards, controller.signal);
      setData(result);
    } catch (err) {
      if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
        setError(err.response?.data?.error || err.message || 'Failed to generate content.');
      }
    } finally {
      if (abortControllerRef.current === controller) setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);
  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return { data, loading, error, generate, clearError, reset };
}
