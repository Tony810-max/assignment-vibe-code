import { useEffect, useState } from "react";
import { api } from "../services/api";

export function useApi(path) {
  const [result, setResult] = useState({
    data: null,
    loading: true,
    error: "",
  });
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setResult((current) => ({ ...current, loading: true, error: "" }));
    api(path, { signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted)
          setResult({ data, loading: false, error: "" });
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setResult({ data: null, loading: false, error: error.message });
      });
    return () => controller.abort();
  }, [path, version]);
  return { ...result, reload: () => setVersion((value) => value + 1) };
}
