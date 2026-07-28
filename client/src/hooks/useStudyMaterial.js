import { useState, useCallback, useRef } from 'react';
import { generateStudyMaterial } from '../services/api';

/**
 * Custom hook that manages the full lifecycle of study material generation:
 * - Loading / error / data states
 * - Request cancellation (AbortController)
 * - Race-condition prevention (old responses can't overwrite new ones)
 * - Network-offline detection
 * - Timeout detection
 */
const useStudyMaterial = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Ref keeps the current AbortController so we can cancel in-flight requests
  const abortControllerRef = useRef(null);
  // Monotonically increasing ID to guard against stale responses
  const requestIdRef = useRef(0);

  const generate = useCallback(async (topic, difficulty, cards) => {
    // Check network connectivity
    if (!navigator.onLine) {
      setError('No internet connection.');
      return;
    }

    // Cancel any in-flight request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    // Increment request ID — only the latest request may write state
    const currentRequestId = ++requestIdRef.current;

    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await generateStudyMaterial(
        topic,
        difficulty,
        cards,
        controller.signal
      );

      // Guard: only apply if this is still the latest request
      if (currentRequestId !== requestIdRef.current) return;

      setData(result);
    } catch (err) {
      // Ignore aborted requests (user cancelled or component unmounted)
      if (err.name === 'AbortError' || err.code === 'ERR_CANCELED') return;
      if (currentRequestId !== requestIdRef.current) return;

      // Determine a user-friendly error message
      if (!navigator.onLine) {
        setError('No internet connection.');
      } else if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
        setError('Request timed out. Please try again.');
      } else if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.request && !err.response) {
        setError('Unable to contact AI. Please check your connection.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const reset = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setData(null);
    setLoading(false);
    setError(null);
  }, []);

  return { data, loading, error, generate, clearError, reset };
};

export default useStudyMaterial;
