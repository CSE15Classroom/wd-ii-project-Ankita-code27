import { useApp } from "../../context/AppContext";
import { suggestions } from "../../data/mockData";

const Sidebar = () => {
  const { followed, toggleFollow, profile } = useApp(); // ✅ real profile

  return (
    <div style={{ width:"290px", paddingTop:"8px", flexShrink:0 }}>
      <div style={{ display:"flex", alignItems:"center", gap:"14px", marginBottom:"20px" }}>
        <img src={profile.avatar}  // ✅ real avatar
          style={{ width:"52px", height:"52px", borderRadius:"50%", objectFit:"cover" }} />
        <div>
          <div style={{ fontWeight:700, fontSize:"14px" }}>{profile.username}</div>  {/* ✅ real username */}
          <div style={{ color:"#8e8e8e", fontSize:"13px" }}>{profile.name}</div>     {/* ✅ real name */}
        </div>
        <button style={{ marginLeft:"auto", color:"#0095f6", fontWeight:700, fontSize:"13px", background:"none", border:"none", cursor:"pointer" }}>
          Switch
        </button>
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"14px" }}>
        <span style={{ color:"#8e8e8e", fontWeight:700, fontSize:"14px" }}>Suggestions For You</span>
        <span style={{ fontSize:"12px", fontWeight:700, cursor:"pointer" }}>See All</span>
      </div>

      {suggestions.map(s => (
        <div key={s.id} style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"12px" }}>
          <img src={s.avatar} style={{ width:"38px", height:"38px", borderRadius:"50%", objectFit:"cover" }} />
          <div style={{ flex:1 }}>
            <div style={{ fontSize:"13px", fontWeight:700 }}>{s.user}</div>
            <div style={{ fontSize:"12px", color:"#8e8e8e" }}>{s.reason}</div>
          </div>
          <button onClick={() => toggleFollow(s.user)} style={{
            background:"none", border:"none", cursor:"pointer", fontSize:"13px", fontWeight:700,
            color: followed[s.user] ? "#8e8e8e" : "#0095f6"
          }}>
            {followed[s.user] ? "Following" : "Follow"}
          </button>
        </div>
      ))}

      <div style={{ marginTop:"20px", fontSize:"11px", color:"#c7c7c7", lineHeight:2 }}>
        About · Help · Press · API · Jobs · Privacy · Terms<br />
        © 2025 Instagram from Meta
      </div>
    </div>
  );
};

export default Sidebar;