import { useEffect, useState, useRef } from "react";

const USGS_URL = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";

export default function useEarthquakes({ poll = false } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);

  async function fetchData() {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(USGS_URL, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      if (err.name !== "AbortError") setError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
    let interval;
    if (poll) interval = setInterval(fetchData, 5 * 60 * 1000); // optional poll
    return () => {
      controllerRef.current?.abort();
      clearInterval(interval);
    };
  }, [poll]);

  return { data, loading, error, refetch: fetchData };
}
