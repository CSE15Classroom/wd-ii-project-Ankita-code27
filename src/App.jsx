import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar    from "./components/Navbar/Navbar";
import Home      from "./pages/Home";
import Explore   from "./pages/Explore";
import Profile   from "./pages/Profile";
import Login     from "./pages/Login";
import Messages  from "./pages/Messages";
import Search    from "./pages/Search";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/profile/:username" element={<Profile />} />
        <Route path="/login"   element={<Login />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/search"  element={<Search />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;