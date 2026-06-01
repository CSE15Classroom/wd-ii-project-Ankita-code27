import { useState, useRef } from "react";
import {
  FaHeart, FaRegHeart, FaRegComment,
  FaRegBookmark, FaBookmark, FaPaperPlane, FaEllipsisH
} from "react-icons/fa";

const EMOJIS = ["❤️","🔥","😍","👏","😂","😮","😢","🙌"];

const Post = ({ post }) => {
  const [liked, setLiked]           = useState(false);
  const [likes, setLikes]           = useState(post.likes);
  const [saved, setSaved]           = useState(false);
  const [comments, setComments]     = useState(post.comments);
  const [commentText, setComment]   = useState("");
  const [showCmts, setShowCmts]     = useState(false);
  const [heartAnim, setHeartAnim]   = useState(false);
  const [showOpts, setShowOpts]     = useState(false);
  const [cmtLiked, setCmtLiked]     = useState({});
  const inputRef = useRef(null);

  const handleLike = () => {
    setLiked(l => !l);
    setLikes(n => liked ? n - 1 : n + 1);
  };

  const handleDoubleTap = () => {
    if (!liked) { setLiked(true); setLikes(n => n + 1); }
    setHeartAnim(true);
    setTimeout(() => setHeartAnim(false), 700);
  };

  const postComment = () => {
    if (!commentText.trim()) return;
    setComments(c => [...c, { user:"you", text: commentText.trim() }]);
    setComment("");
    setShowCmts(true);
  };

  const toggleCmtLike = (i) =>
    setCmtLiked(prev => ({ ...prev, [i]: !prev[i] }));

  const addEmoji = (emoji) => {
    setComment(c => c + emoji);
    inputRef.current?.focus();
  };

  return (
    <div style={{ background:"#fff", border:"1px solid #dbdbdb", borderRadius:"8px", overflow:"hidden", marginBottom:"4px" }}>

      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", padding:"10px 14px", gap:"10px" }}>
        <div style={{
          width:"36px", height:"36px", borderRadius:"50%", padding:"2px", flexShrink:0,
          background:"linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)"
        }}>
          <img src={post.avatar} alt={post.user}
            style={{ width:"100%", height:"100%", borderRadius:"50%", border:"2px solid #fff", objectFit:"cover" }} />
        </div>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:700, fontSize:"14px" }}>{post.user}</div>
          {post.location && <div style={{ fontSize:"12px", color:"#8e8e8e" }}>{post.location}</div>}
        </div>
        <button onClick={() => setShowOpts(o => !o)}
          style={{ background:"none", border:"none", cursor:"pointer", color:"#8e8e8e", padding:"4px" }}>
          <FaEllipsisH />
        </button>
      </div>

      {/* Options dropdown */}
      {showOpts && (
        <div style={{ border:"1px solid #dbdbdb", borderRadius:"8px", margin:"0 14px 8px", overflow:"hidden" }}>
          {["Report", "Unfollow", "Share to...", "Copy link"].map(opt => (
            <div key={opt} onClick={() => { setShowOpts(false); if (opt==="Copy link") { navigator.clipboard?.writeText(window.location.href); alert("Link copied!"); } }}
              style={{
                padding:"11px 14px", fontSize:"14px", cursor:"pointer",
                color: opt==="Report"||opt==="Unfollow" ? "#ed4956" : "#262626",
                borderBottom:"1px solid #efefef",
                fontWeight: opt==="Report" ? 700 : 400
              }}>
              {opt}
            </div>
          ))}
        </div>
      )}

      {/* Image */}
      <div style={{ position:"relative", cursor:"pointer" }} onDoubleClick={handleDoubleTap}>
        <img src={post.image} alt="post" style={{ width:"100%", display:"block" }} />
        <div style={{
          position:"absolute", top:"50%", left:"50%",
          transform:`translate(-50%,-50%) scale(${heartAnim ? 1.2 : 0})`,
          transition:"transform 0.12s", fontSize:"80px", pointerEvents:"none",
          filter:"drop-shadow(0 2px 8px rgba(0,0,0,.35))"
        }}>❤️</div>
      </div>

      {/* Actions */}
      <div style={{ display:"flex", alignItems:"center", padding:"6px 10px", gap:"4px" }}>
        {[
          { onClick: handleLike, icon: liked ? <FaHeart color="#ed4956" size={23}/> : <FaRegHeart size={23}/> },
          { onClick: () => { setShowCmts(true); setTimeout(() => inputRef.current?.focus(), 100); }, icon: <FaRegComment size={23}/> },
          { onClick: () => {}, icon: <FaPaperPlane size={21}/> },
        ].map((btn, i) => (
          <button key={i} onClick={btn.onClick}
            style={{ background:"none", border:"none", cursor:"pointer", padding:"5px 6px", display:"flex",
              transition:"transform .12s" }}
            onMouseEnter={e => e.currentTarget.style.transform="scale(1.15)"}
            onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}>
            {btn.icon}
          </button>
        ))}
        <div style={{ flex:1 }} />
        <button onClick={() => setSaved(s => !s)}
          style={{ background:"none", border:"none", cursor:"pointer", padding:"5px 6px", display:"flex" }}>
          {saved ? <FaBookmark size={22}/> : <FaRegBookmark size={22}/>}
        </button>
      </div>

      {/* Post body */}
      <div style={{ padding:"0 14px 12px" }}>
        <div style={{ fontWeight:700, fontSize:"14px", marginBottom:"6px", cursor:"pointer" }}
          onClick={() => alert(`Liked by alice_92 and ${(likes - 1).toLocaleString()} others`)}>
          {likes.toLocaleString()} likes
        </div>
        <p style={{ fontSize:"14px", lineHeight:1.5, marginBottom:"6px" }}>
          <strong style={{ marginRight:"4px", cursor:"pointer" }}>{post.user}</strong>{post.caption}
        </p>

        {/* Emoji quick react */}
        <div style={{ display:"flex", gap:"6px", marginBottom:"8px", flexWrap:"wrap" }}>
          {EMOJIS.map(e => (
            <button key={e} onClick={() => addEmoji(e)}
              style={{ background:"none", border:"none", cursor:"pointer", fontSize:"18px", padding:"2px",
                borderRadius:"50%", transition:"transform .1s" }}
              onMouseEnter={ev => ev.currentTarget.style.transform="scale(1.3)"}
              onMouseLeave={ev => ev.currentTarget.style.transform="scale(1)"}>
              {e}
            </button>
          ))}
        </div>

        {comments.length > 0 && (
          <div onClick={() => setShowCmts(s => !s)}
            style={{ color:"#8e8e8e", fontSize:"14px", cursor:"pointer", marginBottom:"6px" }}>
            {showCmts ? "Hide comments" : `View all ${comments.length} comments`}
          </div>
        )}

        {showCmts && comments.map((c, i) => (
          <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"4px" }}>
            <p style={{ fontSize:"14px", lineHeight:1.5 }}>
              <strong style={{ marginRight:"4px" }}>{c.user}</strong>{c.text}
            </p>
            <button onClick={() => toggleCmtLike(i)}
              style={{ background:"none", border:"none", cursor:"pointer", fontSize:"12px", marginLeft:"8px", flexShrink:0 }}>
              {cmtLiked[i] ? "❤️" : "🤍"}
            </button>
          </div>
        ))}

        <div style={{ color:"#8e8e8e", fontSize:"11px", textTransform:"uppercase", letterSpacing:".4px", marginTop:"4px" }}>
          {post.time}
        </div>
      </div>

      {/* Add comment */}
      <div style={{ display:"flex", alignItems:"center", borderTop:"1px solid #efefef", padding:"8px 14px", gap:"8px" }}>
        <img src="https://i.pravatar.cc/60?img=5" style={{ width:"28px", height:"28px", borderRadius:"50%", objectFit:"cover" }} />
        <input
          ref={inputRef}
          value={commentText}
          onChange={e => setComment(e.target.value)}
          onKeyDown={e => e.key === "Enter" && postComment()}
          placeholder="Add a comment…"
          style={{ flex:1, border:"none", outline:"none", fontSize:"14px", background:"none" }}
        />
        {commentText && (
          <button onClick={postComment}
            style={{ background:"none", border:"none", color:"#0095f6", fontWeight:700, fontSize:"14px", cursor:"pointer" }}>
            Post
          </button>
        )}
      </div>
    </div>
  );
};

export default Post;