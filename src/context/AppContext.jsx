import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [dark, setDark]         = useState(false);
  const [followed, setFollowed] = useState({});

  // ✅ Profile state lives here — persists across all pages
  const [profile, setProfile] = useState({
    username: "your_username",
    name:     "Your Name",
    bio:      "Capturing moments one frame at a time.",
    location: "India",
    website:  "",
    avatar:   "https://i.pravatar.cc/200?img=5",
  });

  const toggleDark = () => {
    setDark(d => !d);
    document.body.style.background = !dark ? "#000" : "#fafafa";
    document.body.style.color      = !dark ? "#fff" : "#262626";
  };

  const toggleFollow = (user) =>
    setFollowed(f => ({ ...f, [user]: !f[user] }));

  const updateProfile = (newData) =>
    setProfile(prev => ({ ...prev, ...newData }));

  return (
    <AppContext.Provider value={{
      dark, toggleDark,
      followed, toggleFollow,
      profile, updateProfile,   // ✅ expose these
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);