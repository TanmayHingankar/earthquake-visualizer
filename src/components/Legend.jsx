import React from "react";

export default function Legend() {
  return (
    <div className="legend">
      <h4>Depth (km)</h4>
      <div><span className="swatch" style={{background:"#91cf60"}}/> 0–30</div>
      <div><span className="swatch" style={{background:"#fec44f"}}/> 30–70</div>
      <div><span className="swatch" style={{background:"#d95f02"}}/> 70–300</div>
      <div><span className="swatch" style={{background:"#5e2c2c"}}/> 300+</div>
    </div>
  );
}
