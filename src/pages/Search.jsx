import { useState } from "react";
import { useApp } from "../context/AppContext";
import { allUsers } from "../data/mockData";

const Search = () => {
  const [query, setQuery] = useState("");
  const { followed, toggleFollow } = useApp();

  const results = query
    ? allUsers.filter(u =>
        u.user.includes(query.toLowerCase()) ||
        u.name.toLowerCase().includes(query.toLowerCase()))
    : allUsers;

  return (
    <div style={{ maxWidth:"600px", margin:"20px auto", padding:"0 16px" }}>
      <div style={{ display:"flex", alignItems:"center", background:"#efefef", borderRadius:"8px", padding:"10px 14px", gap:"8px", marginBottom:"20px" }}>
        <span style={{ fontSize:"16px" }}>🔍</span>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search users…"
          style={{ flex:1, border:"none", outline:"none", background:"none", fontSize:"15px" }}
          autoFocus
        />
        {query && <button onClick={() => setQuery("")} style={{ background:"none", border:"none", cursor:"pointer", color:"#8e8e8e" }}>✕</button>}
      </div>

      {results.map(u => (
        <div key={u.user} style={{ display:"flex", alignItems:"center", gap:"14px", padding:"10px 0", borderBottom:"1px solid #efefef" }}>
          <img src={u.avatar} style={{ width:"48px", height:"48px", borderRadius:"50%", objectFit:"cover" }} />
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, fontSize:"14px" }}>{u.user}</div>
            <div style={{ fontSize:"13px", color:"#8e8e8e" }}>{u.name} · {u.followers.toLocaleString()} followers</div>
          </div>
          <button onClick={() => toggleFollow(u.user)} style={{
            background: followed[u.user] ? "#efefef" : "#0095f6",
            color: followed[u.user] ? "#262626" : "#fff",
            border:"none", borderRadius:"8px", padding:"7px 16px",
            fontWeight:700, fontSize:"13px", cursor:"pointer"
          }}>
            {followed[u.user] ? "Following" : "Follow"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default Search;