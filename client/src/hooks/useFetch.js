import { useEffect, useState } from "react";
import axios from "axios";

const useFetch = (request, deps = []) => {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: null, data: null, error: null });

  const key = JSON.stringify([...deps, attempt]);

  useEffect(() => {
    const controller = new AbortController();

    request(controller.signal)
      .then((res) => setResult({ key, data: res.data, error: null }))
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setResult({
          key,
          data: null,
          error: {
            message:
              err.response?.data?.message ??
              "Something went wrong. Please try again.",
            status: err.response?.status ?? null,
          },
        });
      });

    return () => controller.abort();
    // `request` is an inline function, so it is deliberately not a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const loading = result.key !== key;
  const refetch = () => setAttempt((n) => n + 1);

  return {
    data: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
    refetch,
  };
};

export default useFetch;
