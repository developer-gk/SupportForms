import { useEffect, useState } from 'react';
import api from '@/services/api';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: boolean;
}

function useFetch<T = unknown>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get<T>(url)
      .then((res) => setData(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error } as FetchState<T>;
}

export default useFetch;
