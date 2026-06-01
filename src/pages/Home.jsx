import Stories   from "../components/Stories/Stories";
import Post      from "../components/Post/Post";
import Sidebar   from "../components/Sidebar/Sidebar";
import { posts } from "../data/mockData";

const Home = () => (
  <div style={{ display:"flex", justifyContent:"center", gap:"28px", padding:"20px 16px", maxWidth:"935px", margin:"auto" }}>
    <div style={{ width:"470px", display:"flex", flexDirection:"column", gap:"20px", flexShrink:0 }}>
      <Stories />
      {posts.map(post => <Post key={post.id} post={post} />)}
    </div>
    <Sidebar />
  </div>
);

export default Home;