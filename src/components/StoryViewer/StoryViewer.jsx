import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

const StoryViewer = ({ stories, startIndex, onClose }) => {
  const [idx, setIdx]         = useState(startIndex);
  const [progress, setProgress] = useState(0);
  const timer   = useRef(null);
  const progRef = useRef(null);

  useEffect(() => {
    setProgress(0);
    progRef.current = 0;
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      progRef.current += 1;
      setProgress(progRef.current);
      if (progRef.current >= 100) goNext();
    }, 35);
    return () => clearInterval(timer.current);
  }, [idx]);

  const goNext = () => {
    if (idx < stories.length - 1) setIdx(i => i + 1);
    else onClose();
  };
  const goPrev = () => { if (idx > 0) setIdx(i => i - 1); };

  const s = stories[idx];

  return (
    <div style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,.85)",
      zIndex:300, display:"flex", alignItems:"center", justifyContent:"center"
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        position:"relative", width:"100%", maxWidth:"400px", height:"700px",
        borderRadius:"12px", overflow:"hidden", background:"#000"
      }}>
        {/* Progress bars */}
        <div style={{ position:"absolute", top:"8px", left:"8px", right:"8px", display:"flex", gap:"3px", zIndex:10 }}>
          {stories.map((_, i) => (
            <div key={i} style={{ flex:1, height:"2px", background:"rgba(255,255,255,.35)", borderRadius:"2px", overflow:"hidden" }}>
              <div style={{
                height:"100%", background:"#fff", borderRadius:"2px",
                width: i < idx ? "100%" : i === idx ? `${progress}%` : "0%",
                transition: i === idx ? "none" : undefined
              }} />
            </div>
          ))}
        </div>

        {/* Story image */}
        <img src={s.image} alt={s.user} style={{ width:"100%", height:"100%", objectFit:"cover" }} />

        {/* Top bar */}
        <div style={{
          position:"absolute", top:"18px", left:0, right:0,
          display:"flex", alignItems:"center", gap:"10px", padding:"0 16px", zIndex:10
        }}>
          <img src={s.avatar} style={{ width:"34px", height:"34px", borderRadius:"50%", border:"2px solid #fff", objectFit:"cover" }} />
          <span style={{ color:"#fff", fontWeight:"600", fontSize:"14px" }}>{s.user}</span>
          <span style={{ color:"rgba(255,255,255,.7)", fontSize:"12px" }}>Just now</span>
          <button onClick={onClose} style={{ marginLeft:"auto", background:"none", border:"none", cursor:"pointer", color:"#fff" }}>
            <FaTimes size={20} />
          </button>
        </div>

        {/* Prev / Next hit areas */}
        <button onClick={goPrev} style={{
          position:"absolute", left:0, top:0, bottom:0, width:"40%",
          background:"none", border:"none", cursor:"pointer"
        }} />
        <button onClick={goNext} style={{
          position:"absolute", right:0, top:0, bottom:0, width:"40%",
          background:"none", border:"none", cursor:"pointer"
        }} />

        {/* Arrow buttons */}
        {idx > 0 && (
          <button onClick={goPrev} style={{
            position:"absolute", left:"12px", top:"50%", transform:"translateY(-50%)",
            background:"rgba(255,255,255,.2)", border:"none", borderRadius:"50%",
            width:"34px", height:"34px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center"
          }}><FaChevronLeft color="#fff" /></button>
        )}
        {idx < stories.length - 1 && (
          <button onClick={goNext} style={{
            position:"absolute", right:"12px", top:"50%", transform:"translateY(-50%)",
            background:"rgba(255,255,255,.2)", border:"none", borderRadius:"50%",
            width:"34px", height:"34px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center"
          }}><FaChevronRight color="#fff" /></button>
        )}
      </div>
    </div>
  );
};

export default StoryViewer;