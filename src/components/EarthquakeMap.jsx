import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import useEarthquakes from "../hooks/useEarthquakes";
import Legend from "./Legend";
import Loading from "./Loading";

function FitBounds({ points }) {
  const map = useMap();
  useEffect(() => {
    if (!points.length) return;
    const latlngs = points.map(p => [p.geometry.coordinates[1], p.geometry.coordinates[0]]);
    map.fitBounds(latlngs, { padding: [40, 40], maxZoom: 6 });
  }, [map, points]);
  return null;
}

export default function EarthquakeMap({ minMag = 0 }) {
  const { data, loading, error, refetch } = useEarthquakes();
  const features = (data?.features || []).filter(f => (f.properties?.mag ?? 0) >= minMag);

  // color by depth
  const colorForDepth = (depth) => {
    if (depth > 300) return "#5e2c2c";
    if (depth > 70) return "#d95f02";
    if (depth > 30) return "#fec44f";
    return "#91cf60";
  };

  if (loading) return <Loading />;
  if (error) return (
    <div className="error">
      <p>Failed to load earthquake data: {error.message}</p>
      <button onClick={refetch}>Retry</button>
    </div>
  );

  return (
    <div className="map-wrap">
      <MapContainer center={[20, 0]} zoom={2} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://stamen.com">Stamen</a> & OpenStreetMap'
          url="https://stamen-tiles.a.ssl.fastly.net/terrain/{z}/{x}/{y}.jpg"
        />
        <FitBounds points={features} />
        {features.map((f) => {
          const [lon, lat, depth] = f.geometry.coordinates;
          const mag = f.properties.mag || 0;
          const id = f.id;
          return (
            <CircleMarker
              key={id}
              center={[lat, lon]}
              radius={Math.max(4, mag * 4)}
              pathOptions={{ color: colorForDepth(depth), fillOpacity: 0.7 }}
            >
              <Popup>
                <div style={{ minWidth: 220 }}>
                  <strong>{f.properties.place}</strong>
                  <p>Magnitude: {mag}</p>
                  <p>Depth: {depth} km</p>
                  <p>Time: {new Date(f.properties.time).toLocaleString()}</p>
                  <a href={f.properties.url} target="_blank" rel="noreferrer">More details</a>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
      <Legend />
      <div className="refresh-btn">
        <button onClick={refetch}>Refresh now</button>
      </div>
    </div>
  );
}
