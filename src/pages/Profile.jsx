import { useState, useRef } from "react";
import { posts }   from "../data/mockData";
import { useApp }  from "../context/AppContext";

const Profile = () => {
  const { toggleDark, dark, profile, updateProfile } = useApp();
  const [tab,       setTab]       = useState("posts");
  const [editOpen,  setEditOpen]  = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [draft,     setDraft]     = useState({ ...profile });
  const fileRef = useRef();

  const openEdit = () => {
    setDraft({ ...profile });
    setEditOpen(true);
  };

  const saveEdit = () => {
    updateProfile(draft);
    setEditOpen(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) setDraft(d => ({ ...d, avatar: URL.createObjectURL(file) }));
  };

  const border = dark ? "#363636" : "#dbdbdb";
  const bg     = dark ? "#000"    : "#fff";
  const color  = dark ? "#fff"    : "#262626";
  const light  = dark ? "#1a1a1a" : "#fafafa";
  const gray   = "#8e8e8e";

  const shareOptions = [
    { label:"WhatsApp", emoji:"💬", action: () => window.open(`https://wa.me/?text=Check out ${profile.username} on Instagram: https://instagram.com/${profile.username}`) },
    { label:"Twitter",  emoji:"🐦", action: () => window.open(`https://twitter.com/intent/tweet?text=Check out ${profile.username}&url=https://instagram.com/${profile.username}`) },
    { label:"Facebook", emoji:"📘", action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=https://instagram.com/${profile.username}`) },
    { label:"Telegram", emoji:"✈️", action: () => window.open(`https://t.me/share/url?url=https://instagram.com/${profile.username}&text=${profile.username} on Instagram`) },
    { label:"Copy Link",emoji:"🔗", action: () => { navigator.clipboard?.writeText(`https://instagram.com/${profile.username}`); alert("Link copied! ✅"); } },
    { label:"QR Code",  emoji:"📷", action: () => window.open(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://instagram.com/${profile.username}`) },
    { label:"Email",    emoji:"📧", action: () => window.open(`mailto:?subject=Check out ${profile.username} on Instagram&body=https://instagram.com/${profile.username}`) },
    { label:"More",     emoji:"⋯",  action: () => alert("More options coming soon!") },
  ];

  return (
    <div style={{ maxWidth:"935px", margin:"30px auto", padding:"0 20px", color }}>

      {/* ── Header ── */}
      <div style={{ display:"flex", gap:"60px", paddingBottom:"30px", borderBottom:`1px solid ${border}`, marginBottom:"20px" }}>
        <img src={profile.avatar} alt="avatar"
          style={{ width:"130px", height:"130px", borderRadius:"50%", objectFit:"cover" }} />

        <div style={{ flex:1 }}>
          <div style={{ display:"flex", gap:"12px", alignItems:"center", marginBottom:"16px", flexWrap:"wrap" }}>
            <h2 style={{ fontWeight:300, fontSize:"22px", color }}>{profile.username}</h2>
            <button onClick={openEdit} style={{ padding:"7px 16px", border:`1px solid ${border}`, borderRadius:"8px", fontWeight:700, fontSize:"14px", background:light, cursor:"pointer", color }}>
              Edit Profile
            </button>
            {/* ✅ Share Profile button now opens modal */}
            <button onClick={() => setShareOpen(true)} style={{ padding:"7px 16px", border:`1px solid ${border}`, borderRadius:"8px", fontWeight:700, fontSize:"14px", background:light, cursor:"pointer", color }}>
              Share Profile
            </button>
            <button onClick={toggleDark} style={{ padding:"7px 10px", border:`1px solid ${border}`, borderRadius:"8px", background:light, cursor:"pointer", fontSize:"16px" }}>
              {dark ? "☀️" : "🌙"}
            </button>
          </div>

          <div style={{ display:"flex", gap:"36px", marginBottom:"16px" }}>
            {[["4","posts"],["1,284","followers"],["567","following"]].map(([n,l]) => (
              <div key={l}>
                <strong style={{ display:"block", fontSize:"18px", color }}>{n}</strong>
                <span style={{ fontSize:"14px", color:gray }}>{l}</span>
              </div>
            ))}
          </div>

          <p style={{ fontSize:"14px", lineHeight:1.7, color }}>
            <strong>{profile.name}</strong><br />
            {profile.location && <span>📍 {profile.location} &nbsp;|&nbsp; </span>}
            Photography 📸<br />
            <span style={{ color:gray }}>{profile.bio}</span><br />
            {profile.website && (
              <a href={profile.website} target="_blank" rel="noreferrer" style={{ color:"#0095f6" }}>
                {profile.website}
              </a>
            )}
          </p>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div style={{ display:"flex", borderBottom:`1px solid ${border}`, marginBottom:"16px" }}>
        {[["posts","Posts"],["tagged","Tagged"]].map(([key,label]) => (
          <button key={key} onClick={() => setTab(key)} style={{
            flex:1, padding:"10px", border:"none", background:"none", cursor:"pointer",
            fontSize:"13px", fontWeight:700, letterSpacing:"1px",
            borderBottom: tab===key ? `1px solid ${color}` : "1px solid transparent",
            color: tab===key ? color : gray
          }}>{label}</button>
        ))}
      </div>

      {/* ── Grid ── */}
      {tab === "posts" ? (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"2px" }}>
          {posts.map(p => (
            <div key={p.id} style={{ aspectRatio:"1", overflow:"hidden", cursor:"pointer" }}>
              <img src={p.image} alt="post"
                style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform .2s" }}
                onMouseEnter={e => e.currentTarget.style.transform="scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
              />
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding:"60px", textAlign:"center", color:gray }}>
          No tagged posts yet.
        </div>
      )}

      {/* ── Edit Profile Modal ── */}
      {editOpen && (
        <div onClick={() => setEditOpen(false)} style={{
          position:"fixed", inset:0, background:"rgba(0,0,0,0.55)",
          zIndex:300, display:"flex", alignItems:"center", justifyContent:"center"
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background:bg, borderRadius:"12px", width:"500px", maxWidth:"95vw",
            maxHeight:"90vh", overflowY:"auto", boxShadow:"0 10px 40px rgba(0,0,0,.2)"
          }}>
            <div style={{
              display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"16px 20px", borderBottom:`1px solid ${border}`,
              position:"sticky", top:0, background:bg, zIndex:10
            }}>
              <button onClick={() => setEditOpen(false)}
                style={{ background:"none", border:"none", cursor:"pointer", fontSize:"14px", color:gray }}>
                Cancel
              </button>
              <span style={{ fontWeight:700, fontSize:"16px", color }}>Edit profile</span>
              <button onClick={saveEdit}
                style={{ background:"none", border:"none", cursor:"pointer", color:"#0095f6", fontWeight:700, fontSize:"14px" }}>
                Done
              </button>
            </div>

            <div style={{ display:"flex", alignItems:"center", gap:"16px", padding:"20px", background:light, borderBottom:`1px solid ${border}` }}>
              <img src={draft.avatar} alt="avatar"
                style={{ width:"56px", height:"56px", borderRadius:"50%", objectFit:"cover" }} />
              <div>
                <p style={{ fontWeight:700, fontSize:"14px", color }}>{draft.username}</p>
                <button onClick={() => fileRef.current.click()}
                  style={{ background:"none", border:"none", color:"#0095f6", fontWeight:700, fontSize:"14px", cursor:"pointer", padding:0 }}>
                  Change profile photo
                </button>
                <input type="file" ref={fileRef} accept="image/*" style={{ display:"none" }} onChange={handleAvatarChange} />
              </div>
            </div>

            <div style={{ padding:"8px 0" }}>
              {[
                { label:"Name",     key:"name",     type:"text" },
                { label:"Username", key:"username", type:"text" },
                { label:"Website",  key:"website",  type:"url"  },
                { label:"Location", key:"location", type:"text" },
              ].map(({ label, key, type }) => (
                <div key={key} style={{ padding:"12px 20px", borderBottom:`1px solid ${border}` }}>
                  <label style={{ display:"block", fontSize:"12px", fontWeight:700, color:gray, marginBottom:"4px", textTransform:"uppercase", letterSpacing:".5px" }}>
                    {label}
                  </label>
                  <input
                    type={type}
                    value={draft[key]}
                    onChange={e => setDraft(d => ({ ...d, [key]: e.target.value }))}
                    style={{ width:"100%", border:"none", outline:"none", fontSize:"15px", background:"none", color }}
                  />
                </div>
              ))}

              <div style={{ padding:"12px 20px", borderBottom:`1px solid ${border}` }}>
                <label style={{ display:"block", fontSize:"12px", fontWeight:700, color:gray, marginBottom:"4px", textTransform:"uppercase", letterSpacing:".5px" }}>
                  Bio
                </label>
                <textarea
                  value={draft.bio}
                  onChange={e => setDraft(d => ({ ...d, bio: e.target.value }))}
                  rows={3}
                  maxLength={150}
                  style={{ width:"100%", border:"none", outline:"none", resize:"none", fontSize:"15px", background:"none", color, lineHeight:1.5 }}
                />
                <div style={{ textAlign:"right", fontSize:"12px", color:gray }}>{draft.bio.length} / 150</div>
              </div>
            </div>

            <div style={{ padding:"16px 20px" }}>
              <button onClick={saveEdit} style={{
                width:"100%", padding:"12px", background:"#0095f6", color:"#fff",
                border:"none", borderRadius:"8px", fontWeight:700, fontSize:"15px", cursor:"pointer"
              }}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Share Profile Modal ── */}
      {shareOpen && (
        <div onClick={() => setShareOpen(false)} style={{
          position:"fixed", inset:0, background:"rgba(0,0,0,0.55)",
          zIndex:300, display:"flex", alignItems:"center", justifyContent:"center"
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background:bg, borderRadius:"16px", width:"420px", maxWidth:"95vw",
            boxShadow:"0 10px 40px rgba(0,0,0,.25)", overflow:"hidden"
          }}>

            {/* Modal header */}
            <div style={{
              display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"16px 20px", borderBottom:`1px solid ${border}`
            }}>
              <span style={{ fontWeight:700, fontSize:"16px", color }}>Share Profile</span>
              <button onClick={() => setShareOpen(false)}
                style={{ background:"none", border:"none", cursor:"pointer", fontSize:"24px", color:gray, lineHeight:1 }}>
                ×
              </button>
            </div>

            {/* Profile preview */}
            <div style={{ display:"flex", alignItems:"center", gap:"14px", padding:"20px", borderBottom:`1px solid ${border}` }}>
              <img src={profile.avatar}
                style={{ width:"56px", height:"56px", borderRadius:"50%", objectFit:"cover" }} />
              <div>
                <p style={{ fontWeight:700, fontSize:"15px", color }}>{profile.username}</p>
                <p style={{ fontSize:"13px", color:gray }}>{profile.name}</p>
              </div>
            </div>

            {/* Copyable link bar */}
            <div style={{ padding:"16px 20px", borderBottom:`1px solid ${border}` }}>
              <p style={{ fontSize:"12px", fontWeight:700, color:gray, marginBottom:"8px", textTransform:"uppercase", letterSpacing:".5px" }}>
                Profile Link
              </p>
              <div style={{
                display:"flex", alignItems:"center", gap:"8px",
                background: dark ? "#1a1a1a" : "#f5f5f5",
                borderRadius:"8px", padding:"10px 14px"
              }}>
                <span style={{ flex:1, fontSize:"13px", color, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  instagram.com/{profile.username}
                </span>
                <button
                  onClick={() => { navigator.clipboard?.writeText(`https://instagram.com/${profile.username}`); alert("Link copied! ✅"); }}
                  style={{ background:"#0095f6", color:"#fff", border:"none", borderRadius:"6px", padding:"6px 14px", fontWeight:700, fontSize:"13px", cursor:"pointer", flexShrink:0 }}>
                  Copy
                </button>
              </div>
            </div>

            {/* Share options grid */}
            <div style={{ padding:"16px 20px" }}>
              <p style={{ fontSize:"12px", fontWeight:700, color:gray, marginBottom:"12px", textTransform:"uppercase", letterSpacing:".5px" }}>
                Share to
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"12px" }}>
                {shareOptions.map(({ label, emoji, action }) => (
                  <button key={label} onClick={action} style={{
                    display:"flex", flexDirection:"column", alignItems:"center", gap:"6px",
                    background:"none", border:"none", cursor:"pointer", padding:"8px 4px",
                    borderRadius:"8px", transition:"background .15s"
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = dark ? "#1a1a1a" : "#f5f5f5"}
                    onMouseLeave={e => e.currentTarget.style.background = "none"}
                  >
                    <div style={{
                      width:"50px", height:"50px", borderRadius:"50%",
                      background: dark ? "#1a1a1a" : "#f0f0f0",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:"22px", border:`1px solid ${border}`
                    }}>
                      {emoji}
                    </div>
                    <span style={{ fontSize:"11px", color:gray, textAlign:"center" }}>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Close button */}
            <div style={{ padding:"0 20px 20px" }}>
              <button onClick={() => setShareOpen(false)} style={{
                width:"100%", padding:"12px",
                background: dark ? "#1a1a1a" : "#efefef",
                border:"none", borderRadius:"8px", fontWeight:700,
                fontSize:"14px", cursor:"pointer", color
              }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;