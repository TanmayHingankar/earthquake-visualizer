import React from "react";
import useEarthquakes from "../hooks/useEarthquakes";

export default function Sidebar({ minMag = 0 }) {
  const { data, loading } = useEarthquakes();
  const features = (data?.features || []).filter(f => (f.properties?.mag ?? 0) >= minMag)
    .sort((a,b) => (b.properties.mag || 0) - (a.properties.mag || 0));

  if (loading) return <aside className="sidebar">Loading…</aside>;

  return (
    <aside className="sidebar">
      <h2>Recent earthquakes (24h)</h2>
      <ul>
        {features.map(f => (
          <li key={f.id} className="eq-item">
            <div className="eq-place">{f.properties.place}</div>
            <div className="eq-meta">
              <span>Mag {f.properties.mag?.toFixed(1)}</span>
              <span>{new Date(f.properties.time).toLocaleTimeString()}</span>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
