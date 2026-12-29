// Sirf is file ko edit karein.
const CONFIG = {
 scriptUrl: "https://script.google.com/macros/s/AKfycbzgheesUGYLwGCNWLhhsWcCgej4igJgC9u2eesbzVN2xEo-82cmjUrMBCrmGaJDsZGT/exec",
  downloadUrl: "https://median.co/share/yeqlkxq#apk",
  social: {
    facebook: "https://www.facebook.com/share/1KUFAE8VN2/",   
    youtube: "https://youtube.com/@aflahquranacademy85",
    instagram: "https://www.instagram.com/aflahquran85",
    tiktok: "https://www.tiktok.com/@aflah.quran.acade",
    whatsapp: "https://whatsapp.com/channel/0029Vb9aEjfChq6LtcAYa71f"
  },
  results: [],     // {title:"", detail:""}  sirf verified results
  // Namoona cards (asal students nahi). Ijazat ke baad naam/photo badlein.
  male: [1, 2, 3].map(n => ({ name: "Male Student " + n, note: "Sample profile", photo: "" })),
  female: [1, 2, 3].map(n => ({ name: "Female Student " + n, note: "Sample profile", photo: "" }))
};
