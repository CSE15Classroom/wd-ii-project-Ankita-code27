import { useState } from "react";
import { stories } from "../../data/mockData";
import StoryViewer from "../StoryViewer/StoryViewer";

const Stories = () => {
  const [seen, setSeen]       = useState({});
  const [viewing, setViewing] = useState(null);

  const open = (idx) => {
    setSeen(s => ({ ...s, [stories[idx].id]: true }));
    setViewing(idx);
  };

  return (
    <>
      <div style={{
        display:"flex", gap:"12px", overflowX:"auto", padding:"12px",
        background:"#fff", border:"1px solid #dbdbdb", borderRadius:"8px",
        scrollbarWidth:"none"
      }}>
        {stories.map((s, i) => (
          <div key={s.id} onClick={() => open(i)}
            style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"5px", cursor:"pointer", minWidth:"62px" }}>
            <div style={{
              width:"62px", height:"62px", borderRadius:"50%", padding:"2.5px", flexShrink:0,
              background: s.isYours
                ? "#dbdbdb"
                : seen[s.id]
                ? "#c7c7c7"
                : "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)"
            }}>
              <div style={{ width:"100%", height:"100%", borderRadius:"50%", border:"2.5px solid #fff", overflow:"hidden", position:"relative" }}>
                <img src={s.avatar} alt={s.user} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                {s.isYours && (
                  <div style={{
                    position:"absolute", bottom:"-1px", right:"-1px", background:"#0095f6",
                    color:"#fff", borderRadius:"50%", width:"18px", height:"18px", fontSize:"14px",
                    display:"flex", alignItems:"center", justifyContent:"center", border:"2px solid #fff"
                  }}>+</div>
                )}
              </div>
            </div>
            <p style={{ fontSize:"11px", textAlign:"center", maxWidth:"62px", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
              {s.isYours ? "Your Story" : s.user}
            </p>
          </div>
        ))}
      </div>

      {viewing !== null && (
        <StoryViewer
          stories={stories}
          startIndex={viewing}
          onClose={() => setViewing(null)}
        />
      )}
    </>
  );
};

export default Stories;