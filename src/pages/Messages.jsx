import { useState } from "react";
import { messages } from "../data/mockData";

const Messages = () => {
  const [active, setActive] = useState(null);
  const [chat, setChat]     = useState({});
  const [input, setInput]   = useState("");

  const send = () => {
    if (!input.trim() || active === null) return;
    setChat(c => ({ ...c, [active]: [...(c[active]||[]), { me:true, text:input.trim() }] }));
    setInput("");
    setTimeout(() => {
      const replies = ["Haha 😂","That's so cool!","Tell me more!","Wow, seriously?","❤️"];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      setChat(c => ({ ...c, [active]: [...(c[active]||[]), { me:false, text:reply }] }));
    }, 1000);
  };

  return (
    <div style={{ display:"flex", maxWidth:"935px", margin:"20px auto", height:"calc(100vh - 100px)", border:"1px solid #dbdbdb", borderRadius:"8px", overflow:"hidden", background:"#fff" }}>
      {/* Inbox list */}
      <div style={{ width:"340px", borderRight:"1px solid #dbdbdb", flexShrink:0 }}>
        <div style={{ padding:"16px", fontWeight:700, fontSize:"16px", borderBottom:"1px solid #dbdbdb" }}>
          your_username ▼
        </div>
        {messages.map((dm, i) => (
          <div key={dm.id} onClick={() => setActive(i)}
            style={{
              display:"flex", alignItems:"center", gap:"12px", padding:"12px 16px",
              cursor:"pointer", background: active === i ? "#efefef" : "transparent",
              transition:"background .15s"
            }}>
            <div style={{ position:"relative" }}>
              <img src={dm.avatar} style={{ width:"48px", height:"48px", borderRadius:"50%", objectFit:"cover" }} />
              {dm.online && (
                <div style={{ position:"absolute", bottom:"1px", right:"1px", width:"12px", height:"12px",
                  background:"#1ed760", borderRadius:"50%", border:"2px solid #fff" }} />
              )}
            </div>
            <div style={{ flex:1, overflow:"hidden" }}>
              <div style={{ fontWeight:700, fontSize:"14px" }}>{dm.user}</div>
              <div style={{ fontSize:"13px", color:"#8e8e8e", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {(chat[i]?.at(-1))?.text || dm.preview}
              </div>
            </div>
            <div style={{ fontSize:"12px", color:"#8e8e8e", flexShrink:0 }}>{dm.time}</div>
          </div>
        ))}
      </div>

      {/* Chat window */}
      {active !== null ? (
        <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
          {/* Chat header */}
          <div style={{ display:"flex", alignItems:"center", gap:"12px", padding:"14px 20px", borderBottom:"1px solid #dbdbdb" }}>
            <img src={messages[active].avatar} style={{ width:"36px", height:"36px", borderRadius:"50%", objectFit:"cover" }} />
            <div style={{ fontWeight:700, fontSize:"15px" }}>{messages[active].user}</div>
            {messages[active].online && <span style={{ fontSize:"12px", color:"#8e8e8e" }}>Active now</span>}
          </div>

          {/* Messages */}
          <div style={{ flex:1, padding:"16px 20px", overflowY:"auto", display:"flex", flexDirection:"column", gap:"8px" }}>
            {(chat[active] || []).map((m, i) => (
              <div key={i} style={{ display:"flex", justifyContent: m.me ? "flex-end" : "flex-start" }}>
                <div style={{
                  background: m.me ? "#0095f6" : "#efefef",
                  color: m.me ? "#fff" : "#262626",
                  padding:"8px 14px", borderRadius:"18px",
                  fontSize:"14px", maxWidth:"70%"
                }}>{m.text}</div>
              </div>
            ))}
            {!(chat[active]?.length) && (
              <div style={{ textAlign:"center", color:"#8e8e8e", marginTop:"40px" }}>
                <img src={messages[active].avatar} style={{ width:"80px", height:"80px", borderRadius:"50%", objectFit:"cover", marginBottom:"12px" }} /><br />
                <strong>{messages[active].user}</strong><br />
                <span style={{ fontSize:"14px" }}>Say hi to start the conversation!</span>
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"12px 16px", borderTop:"1px solid #dbdbdb" }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Message…"
              style={{ flex:1, border:"1px solid #dbdbdb", borderRadius:"22px", padding:"10px 16px", outline:"none", fontSize:"14px" }}
            />
            <button onClick={send} style={{
              background: input ? "#0095f6" : "#efefef",
              color: input ? "#fff" : "#8e8e8e",
              border:"none", borderRadius:"8px", padding:"10px 16px",
              fontWeight:700, fontSize:"14px", cursor:"pointer"
            }}>Send</button>
          </div>
        </div>
      ) : (
        <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:"12px", color:"#8e8e8e" }}>
          <div style={{ fontSize:"48px" }}>💬</div>
          <p style={{ fontWeight:700, fontSize:"18px", color:"#262626" }}>Your Messages</p>
          <p style={{ fontSize:"14px" }}>Send private messages to a friend.</p>
        </div>
      )}
    </div>
  );
};

export default Messages;