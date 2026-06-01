import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome, FaCompass, FaPlusSquare, FaHeart,
  FaUser, FaPaperPlane, FaSearch, FaMoon, FaSun
} from "react-icons/fa";
import { useApp } from "../../context/AppContext";
import { notifications } from "../../data/mockData";

const Navbar = () => {
  const location = useLocation();
  const navigate  = useNavigate();
  const { dark, toggleDark } = useApp();
  const [notifOpen,  setNotifOpen]  = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [searchQ,    setSearchQ]    = useState("");
  const [unreadCount, setUnreadCount] = useState(
    notifications.filter(n => n.type === "like" || n.type === "follow").length
  );
  const notifRef = useRef();

  const bg     = dark ? "#000"    : "#fff";
  const color  = dark ? "#fff"    : "#262626";
  const border = dark ? "#363636" : "#dbdbdb";
  const light  = dark ? "#262626" : "#efefef";
  const gray   = dark ? "#a8a8a8" : "#8e8e8e";

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target))
        setNotifOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    if (e.key === "Enter" && searchQ.trim()) {
      navigate(`/search?q=${searchQ}`);
      setSearchQ("");
    }
  };

  const handleNotifOpen = () => {
    setNotifOpen(o => !o);
    if (!notifOpen) setUnreadCount(0); // clear badge when opened
  };

  return (
    <>
      <nav style={{
        background: bg, borderBottom: `1px solid ${border}`,
        position: "sticky", top: 0, zIndex: 100, height: "56px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 16px", transition: "background 0.2s"
      }}>
        {/* Logo */}
        <Link to="/" style={{ fontFamily:"Georgia,serif", fontSize:"22px", fontWeight:"bold", color }}>
          Instagram
        </Link>

        {/* Search */}
        <div style={{ display:"flex", alignItems:"center", background:light, borderRadius:"8px", padding:"7px 12px", gap:"8px", width:"210px" }}>
          <FaSearch size={13} color={gray} />
          <input
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            onKeyDown={handleSearch}
            onFocus={() => navigate("/search")}
            placeholder="Search"
            style={{ background:"none", border:"none", outline:"none", fontSize:"14px", color, width:"100%" }}
          />
        </div>

        {/* Icons */}
        <div style={{ display:"flex", gap:"18px", alignItems:"center" }}>
          {[
            { to:"/",         Icon:FaHome,       title:"Home" },
            { to:"/explore",  Icon:FaCompass,    title:"Explore" },
            { to:"/messages", Icon:FaPaperPlane, title:"Messages" },
          ].map(({ to, Icon, title }) => (
            <Link key={to} to={to} title={title}>
              <Icon size={22} color={isActive(to) ? color : gray} />
            </Link>
          ))}

          {/* Create */}
          <FaPlusSquare
            size={22} color={gray} style={{ cursor:"pointer" }}
            onClick={() => setCreateOpen(true)} title="Create"
          />

          {/* Notifications */}
          <div style={{ position:"relative" }} ref={notifRef}>
            <FaHeart
              size={22} color={notifOpen ? color : gray}
              style={{ cursor:"pointer" }}
              onClick={handleNotifOpen} title="Notifications"
            />
            {unreadCount > 0 && (
              <span style={{
                position:"absolute", top:"-6px", right:"-6px",
                background:"#ed4956", color:"#fff", borderRadius:"50%",
                width:"16px", height:"16px", fontSize:"10px", fontWeight:"700",
                display:"flex", alignItems:"center", justifyContent:"center",
                pointerEvents:"none"
              }}>
                {unreadCount}
              </span>
            )}
            {notifOpen && (
              <NotifPanel
                dark={dark} border={border} bg={bg} color={color} light={light}
              />
            )}
          </div>

          {/* Dark mode */}
          <button onClick={toggleDark} style={{ background:"none", border:"none", cursor:"pointer" }} title="Toggle dark mode">
            {dark ? <FaSun size={20} color={gray} /> : <FaMoon size={20} color={gray} />}
          </button>

          {/* Profile */}
          <Link to="/profile/me" title="Profile">
            <FaUser size={20} color={isActive("/profile/me") ? color : gray} />
          </Link>
        </div>
      </nav>

      {/* Create Post Modal */}
      {createOpen && (
        <CreateModal
          onClose={() => setCreateOpen(false)}
          dark={dark} border={border} bg={bg} color={color} light={light}
        />
      )}
    </>
  );
};

/* ── Notification Panel ── */
const NotifPanel = ({ dark, border, bg, color, light }) => {
  const { followed, toggleFollow } = useApp();
  const [dismissed,   setDismissed]   = useState({});
  const [localNotifs, setLocalNotifs] = useState(notifications);

  const dismiss = (id, e) => {
    e.stopPropagation();
    setDismissed(d => ({ ...d, [id]: true }));
  };

  const markAllRead = () =>
    setLocalNotifs(n => n.map(x => ({ ...x, unread: false })));

  const visible    = localNotifs.filter(n => !dismissed[n.id]);
  const unreadLeft = visible.filter(n => n.unread).length;

  return (
    <div style={{
      position:"absolute", right:0, top:"36px", width:"400px",
      background:bg, border:`1px solid ${border}`, borderRadius:"12px",
      boxShadow:"0 8px 32px rgba(0,0,0,.18)", overflow:"hidden", zIndex:200
    }}>

      {/* Header */}
      <div style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"14px 16px", borderBottom:`1px solid ${border}`
      }}>
        <span style={{ fontWeight:700, fontSize:"16px", color }}>Notifications</span>
        {unreadLeft > 0 && (
          <button onClick={markAllRead} style={{
            background:"none", border:"none", color:"#0095f6",
            fontSize:"13px", fontWeight:700, cursor:"pointer"
          }}>
            Mark all as read
          </button>
        )}
      </div>

      {/* "New" label */}
      {unreadLeft > 0 && (
        <div style={{ padding:"10px 16px 4px" }}>
          <span style={{ fontSize:"13px", fontWeight:700, color:"#8e8e8e" }}>New</span>
        </div>
      )}

      {/* Notification rows */}
      {visible.length === 0 ? (
        <div style={{ padding:"40px 20px", textAlign:"center" }}>
          <div style={{ fontSize:"40px", marginBottom:"10px" }}>🔔</div>
          <p style={{ fontSize:"15px", fontWeight:700, color, marginBottom:"6px" }}>No notifications</p>
          <p style={{ fontSize:"13px", color:"#8e8e8e" }}>
            When someone likes or comments, you'll see it here.
          </p>
        </div>
      ) : (
        visible.map(n => {
          const username = n.text.split(" ")[0];
          const restText = n.text.split(" ").slice(1).join(" ");
          const isFollowing = followed[username];

          return (
            <div key={n.id} style={{
              display:"flex", alignItems:"center", gap:"10px",
              padding:"10px 14px 10px 20px", position:"relative",
              borderBottom:`1px solid ${dark ? "#1a1a1a" : "#f5f5f5"}`,
              background: n.unread
                ? (dark ? "#0a1929" : "#eff7ff")
                : "transparent",
              cursor:"pointer", transition:"background .15s"
            }}
              onMouseEnter={e => e.currentTarget.style.background = dark ? "#111" : "#f5f5f5"}
              onMouseLeave={e => e.currentTarget.style.background = n.unread
                ? (dark ? "#0a1929" : "#eff7ff") : "transparent"}
            >
              {/* Unread dot */}
              {n.unread && (
                <div style={{
                  position:"absolute", left:"7px", top:"50%",
                  transform:"translateY(-50%)", width:"6px", height:"6px",
                  background:"#0095f6", borderRadius:"50%"
                }} />
              )}

              {/* Avatar */}
              <img src={n.avatar} style={{
                width:"44px", height:"44px", borderRadius:"50%",
                objectFit:"cover", flexShrink:0
              }} />

              {/* Text */}
              <div style={{ flex:1, fontSize:"14px", lineHeight:1.45, color }}>
                <strong style={{ cursor:"pointer" }}>{username}</strong>
                {" "}{restText}
                <span style={{ display:"block", fontSize:"12px", color:"#8e8e8e", marginTop:"3px" }}>
                  {n.time}
                </span>
              </div>

              {/* Right: Follow button OR post image */}
              <div style={{ display:"flex", alignItems:"center", gap:"8px", flexShrink:0 }}>
                {n.type === "follow" ? (
                  <button
                    onClick={e => { e.stopPropagation(); toggleFollow(username); }}
                    style={{
                      background: isFollowing
                        ? (dark ? "#1a1a1a" : "#efefef")
                        : "#0095f6",
                      color: isFollowing ? color : "#fff",
                      border:"none", borderRadius:"8px",
                      padding:"7px 16px", fontWeight:700,
                      fontSize:"13px", cursor:"pointer",
                      transition:"all .2s"
                    }}
                  >
                    {isFollowing ? "Following" : "Follow"}
                  </button>
                ) : n.image ? (
                  <img src={n.image} style={{
                    width:"44px", height:"44px", objectFit:"cover",
                    borderRadius:"4px", border:`1px solid ${border}`
                  }} />
                ) : null}

                {/* Dismiss button */}
                <button
                  onClick={e => dismiss(n.id, e)}
                  title="Dismiss"
                  style={{
                    background:"none", border:"none", cursor:"pointer",
                    color:"#8e8e8e", fontSize:"20px", lineHeight:1,
                    padding:"0 2px", display:"flex", alignItems:"center"
                  }}
                >×</button>
              </div>
            </div>
          );
        })
      )}

      {/* Footer */}
      {visible.length > 0 && (
        <div style={{ padding:"12px 16px", borderTop:`1px solid ${border}`, textAlign:"center" }}>
          <button style={{
            background:"none", border:"none", color:"#0095f6",
            fontWeight:700, fontSize:"13px", cursor:"pointer"
          }}>
            See all notifications
          </button>
        </div>
      )}
    </div>
  );
};

/* ── Create Post Modal ── */
const CreateModal = ({ onClose, dark, border, bg, color, light }) => {
  const [preview,  setPreview]  = useState(null);
  const [caption,  setCaption]  = useState("");
  const [location, setLocation] = useState("");

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleShare = () => {
    if (!preview) return alert("Please select an image first.");
    alert("Post shared successfully! ✅");
    onClose();
  };

  return (
    <div onClick={onClose} style={{
      position:"fixed", inset:0, background:"rgba(0,0,0,0.6)",
      zIndex:200, display:"flex", alignItems:"center", justifyContent:"center"
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background:bg, borderRadius:"12px", width:"420px", overflow:"hidden"
      }}>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", padding:"14px", borderBottom:`1px solid ${border}` }}>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:"#8e8e8e", fontSize:"14px" }}>
            Cancel
          </button>
          <span style={{ flex:1, textAlign:"center", fontWeight:700, fontSize:"16px", color }}>
            Create new post
          </span>
          <button onClick={handleShare} style={{ background:"none", border:"none", color:"#0095f6", fontWeight:700, fontSize:"15px", cursor:"pointer" }}>
            Share
          </button>
        </div>

        {!preview ? (
          <div
            onClick={() => document.getElementById("fileInput").click()}
            style={{ padding:"50px 20px", textAlign:"center", border:`2px dashed ${border}`, margin:"20px", borderRadius:"12px", cursor:"pointer" }}
          >
            <div style={{ fontSize:"48px" }}>📸</div>
            <p style={{ color:"#8e8e8e", marginTop:"8px", fontSize:"15px" }}>Drag photos and videos here</p>
            <button style={{ background:"#0095f6", color:"#fff", border:"none", padding:"8px 20px", borderRadius:"8px", fontWeight:700, cursor:"pointer", marginTop:"12px", fontSize:"14px" }}>
              Select from computer
            </button>
            <input type="file" id="fileInput" accept="image/*" style={{ display:"none" }} onChange={handleFile} />
          </div>
        ) : (
          <>
            <img src={preview} style={{ width:"100%", maxHeight:"260px", objectFit:"cover" }} />
            <div style={{ display:"flex", alignItems:"center", gap:"10px", padding:"12px 16px", borderTop:`1px solid ${border}` }}>
              <img src="https://i.pravatar.cc/60?img=5" style={{ width:"32px", height:"32px", borderRadius:"50%", objectFit:"cover" }} />
              <span style={{ fontWeight:700, fontSize:"14px", color }}>you</span>
            </div>
            <textarea
              value={caption}
              onChange={e => setCaption(e.target.value)}
              placeholder="Write a caption…"
              rows={3}
              style={{ width:"100%", border:"none", borderTop:`1px solid ${border}`, outline:"none", resize:"none", fontSize:"14px", padding:"12px 16px", background:"none", color }}
            />
            <div style={{ borderTop:`1px solid ${border}`, padding:"12px 16px" }}>
              <input
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="Add location"
                style={{ width:"100%", border:"none", outline:"none", fontSize:"14px", background:"none", color }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;