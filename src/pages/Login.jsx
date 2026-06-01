import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [user, setUser]   = useState("");
  const [pass, setPass]   = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!user || !pass) { setError("Please fill in both fields."); return; }
    if (pass.length < 6) { setError("Password must be at least 6 characters."); return; }
    navigate("/");
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", paddingTop:"60px", minHeight:"80vh" }}>
      <div style={{ border:"1px solid #dbdbdb", padding:"40px 40px 30px", width:"350px", display:"flex", flexDirection:"column", gap:"12px", marginBottom:"10px", background:"#fff" }}>
        <h1 style={{ textAlign:"center", fontFamily:"Georgia,serif", fontSize:"36px", marginBottom:"16px" }}>Instagram</h1>
        {["phone number, username, or email", "password"].map((ph, i) => (
          <input key={ph} type={i===1?"password":"text"} placeholder={ph.charAt(0).toUpperCase()+ph.slice(1)}
            value={i===0?user:pass} onChange={e => i===0?setUser(e.target.value):setPass(e.target.value)}
            style={{ padding:"10px", border:"1px solid #dbdbdb", borderRadius:"4px", background:"#fafafa", outline:"none", fontSize:"14px" }}
          />
        ))}
        {error && <p style={{ color:"#ed4956", fontSize:"13px", textAlign:"center" }}>{error}</p>}
        <button onClick={handleLogin} style={{ padding:"10px", background:"#0095f6", color:"#fff", border:"none", borderRadius:"8px", fontWeight:700, cursor:"pointer", fontSize:"14px" }}>
          Log In
        </button>
        <div style={{ display:"flex", alignItems:"center", gap:"10px", margin:"4px 0" }}>
          <div style={{ flex:1, height:"1px", background:"#dbdbdb" }} />
          <span style={{ color:"#8e8e8e", fontSize:"13px", fontWeight:700 }}>OR</span>
          <div style={{ flex:1, height:"1px", background:"#dbdbdb" }} />
        </div>
        <button style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"8px", background:"none", border:"none", color:"#385185", fontWeight:700, fontSize:"14px", cursor:"pointer" }}>
          🔵 Log in with Facebook
        </button>
        <p style={{ textAlign:"center", color:"#0095f6", cursor:"pointer", fontSize:"14px", marginTop:"4px" }}>Forgot password?</p>
      </div>
      <div style={{ border:"1px solid #dbdbdb", padding:"18px", width:"350px", textAlign:"center", background:"#fff" }}>
        Don't have an account? <strong style={{ color:"#0095f6", cursor:"pointer" }} onClick={() => alert("Sign up coming soon!")}>Sign up</strong>
      </div>
    </div>
  );
};

export default Login;