export const posts = [
  { id:1, user:"john_doe", avatar:"https://i.pravatar.cc/60?img=7", location:"New York, USA", image:"https://picsum.photos/600?random=11", likes:1284, caption:"Golden hour never disappoints ✨ #photography #goldenhour", time:"2 HOURS AGO", comments:[{user:"alice_92",text:"Absolutely stunning! 😍"},{user:"sara_art",text:"This is unreal 🔥"},{user:"raj_dev",text:"Where is this? 🙌"}] },
  { id:2, user:"alice_92", avatar:"https://i.pravatar.cc/60?img=2", location:"Paris, France", image:"https://picsum.photos/600?random=22", likes:876, caption:"La vie est belle 🥐☕ #paris #travel #wanderlust", time:"5 HOURS AGO", comments:[{user:"john_doe",text:"So jealous right now 😭"},{user:"mike_photo",text:"Gorgeous shot!"}] },
  { id:3, user:"sara_art", avatar:"https://i.pravatar.cc/60?img=6", location:"Bali, Indonesia", image:"https://picsum.photos/600?random=33", likes:3421, caption:"Rice terraces at sunrise 🌅 Still pinching myself #bali #travel", time:"1 DAY AGO", comments:[{user:"lisa_eats",text:"On my bucket list 🌿"},{user:"bob_travels",text:"Beyond beautiful!"}] },
  { id:4, user:"raj_dev", avatar:"https://i.pravatar.cc/60?img=9", location:"Tokyo, Japan", image:"https://picsum.photos/600?random=44", likes:542, caption:"Neon dreams 🌃 Tokyo never sleeps #tokyo #nightlife", time:"2 DAYS AGO", comments:[{user:"mike_photo",text:"That lighting 🤌"},{user:"john_doe",text:"Tokyo energy is unmatched"}] },
];

export const stories = [
  { id:0, user:"your_story", avatar:"https://i.pravatar.cc/100?img=5", image:"https://picsum.photos/420/700?random=99", isYours:true },
  { id:1, user:"alice_92",   avatar:"https://i.pravatar.cc/100?img=2", image:"https://picsum.photos/420/700?random=1" },
  { id:2, user:"bob_travels",avatar:"https://i.pravatar.cc/100?img=3", image:"https://picsum.photos/420/700?random=2" },
  { id:3, user:"sara_art",   avatar:"https://i.pravatar.cc/100?img=6", image:"https://picsum.photos/420/700?random=3" },
  { id:4, user:"mike_photo", avatar:"https://i.pravatar.cc/100?img=4", image:"https://picsum.photos/420/700?random=4" },
  { id:5, user:"raj_dev",    avatar:"https://i.pravatar.cc/100?img=9", image:"https://picsum.photos/420/700?random=5" },
  { id:6, user:"lisa_eats",  avatar:"https://i.pravatar.cc/100?img=8", image:"https://picsum.photos/420/700?random=6" },
];

export const suggestions = [
  { id:1, user:"mike_photo", avatar:"https://i.pravatar.cc/60?img=4", reason:"Followed by alice_92" },
  { id:2, user:"lisa_eats",  avatar:"https://i.pravatar.cc/60?img=8", reason:"New to Instagram" },
  { id:3, user:"bob_travels",avatar:"https://i.pravatar.cc/60?img=3", reason:"Suggested for you" },
];

export const notifications = [
  { id:1, avatar:"https://i.pravatar.cc/60?img=2", text:"alice_92 liked your photo.", time:"2m",  image:"https://picsum.photos/40?random=11", type:"like" },
  { id:2, avatar:"https://i.pravatar.cc/60?img=7", text:"john_doe started following you.", time:"15m", image:null, type:"follow" },
  { id:3, avatar:"https://i.pravatar.cc/60?img=6", text:"sara_art commented: Amazing shot! 😍", time:"1h",  image:"https://picsum.photos/40?random=22", type:"comment" },
  { id:4, avatar:"https://i.pravatar.cc/60?img=9", text:"raj_dev liked your photo.", time:"3h",  image:"https://picsum.photos/40?random=33", type:"like" },
  { id:5, avatar:"https://i.pravatar.cc/60?img=4", text:"mike_photo mentioned you in a comment.", time:"5h",  image:null, type:"mention" },
];

export const messages = [
  { id:1, user:"alice_92",   avatar:"https://i.pravatar.cc/60?img=2", preview:"Loved that photo! 😍",  time:"2m",  online:true },
  { id:2, user:"bob_travels",avatar:"https://i.pravatar.cc/60?img=3", preview:"When are you going next?", time:"1h",  online:true },
  { id:3, user:"sara_art",   avatar:"https://i.pravatar.cc/60?img=6", preview:"Check out my new post!", time:"3h",  online:false },
  { id:4, user:"mike_photo", avatar:"https://i.pravatar.cc/60?img=4", preview:"Collab?",               time:"1d",  online:false },
];

export const allUsers = [
  { user:"alice_92",   avatar:"https://i.pravatar.cc/60?img=2", name:"Alice Johnson",  followers:2100 },
  { user:"bob_travels",avatar:"https://i.pravatar.cc/60?img=3", name:"Bob Travels",    followers:5400 },
  { user:"sara_art",   avatar:"https://i.pravatar.cc/60?img=6", name:"Sara Art",       followers:8900 },
  { user:"mike_photo", avatar:"https://i.pravatar.cc/60?img=4", name:"Mike Photo",     followers:15000 },
  { user:"john_doe",   avatar:"https://i.pravatar.cc/60?img=7", name:"John Doe",       followers:980 },
  { user:"raj_dev",    avatar:"https://i.pravatar.cc/60?img=9", name:"Raj Dev",        followers:1200 },
  { user:"lisa_eats",  avatar:"https://i.pravatar.cc/60?img=8", name:"Lisa Eats",      followers:3400 },
];