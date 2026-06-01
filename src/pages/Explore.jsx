import { useState } from "react";

const COUNTS = [3421,1284,876,542,789,2100,654,923,1543,432,876,234];

const Explore = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ maxWidth:"935px", margin:"20px auto", padding:"0 16px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"2px" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ aspectRatio:"1", overflow:"hidden", cursor:"pointer", position:"relative" }}>
            <img
              src={`https://picsum.photos/400?random=${i + 50}`}
              alt="explore"
              style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform .2s",
                transform: hovered === i ? "scale(1.05)" : "scale(1)" }}
            />
            {hovered === i && (
              <div style={{
                position:"absolute", inset:0, background:"rgba(0,0,0,.35)",
                display:"flex", alignItems:"center", justifyContent:"center", gap:"20px"
              }}>
                <span style={{ color:"#fff", fontWeight:700, fontSize:"15px" }}>❤️ {COUNTS[i].toLocaleString()}</span>
                <span style={{ color:"#fff", fontWeight:700, fontSize:"15px" }}>💬 {Math.round(COUNTS[i]/10)}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;