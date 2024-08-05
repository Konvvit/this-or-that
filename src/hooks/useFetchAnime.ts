import { useState, useEffect } from 'react';
import { Anime } from '../Types';

const useFetchAnime = (apiUrl: string) => {
  const [data, setData] = useState<Anime | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true); // Start loading before fetching
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error('Network response was not ok'); // Throw if response is not OK
        }
        const result = await response.json();
        setData(result.data); // Ensure this matches the structure of your API response
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Optional cleanup function
    return () => {
      setData(null);
      setError(null);
    };
  }, [apiUrl]);

  return { data, loading, error };
};

export { useFetchAnime };







