/* =========================================================
   SEMUA ISI WEBSITE ADA DI FILE INI.
   Cukup edit teks di sini, simpan, lalu push ke GitHub.
   ========================================================= */
window.SITE = {
  handle: "@usernamekamu",          // tampil di pojok kanan atas (ganti ya)
  number: "001",                    // nomor kecil di pojok kiri atas
  name: "Karavian Candramawa",
  photo: "assets/photo.jpg",        // foto utama (kotak terakhir di halaman Profil)
  photo2: "assets/photo-2.jpg",     // foto kedua (latar kotak Main avatar)

  /* ---------- PROFIL ---------- */
  age: "20+ (Legal)",
  mbti: "ENTP",
  zodiac: "Aries",
  relationType: ["BxG", "BxB", "BxNB"],
  familyRole: "Dominant",
  loveLanguage: ["Acts of Service", "Quality Time", "Physical Touch"],

  mainAvatar: "Lee Haechan",
  sideAvatars: [
    "Kim Ryul", "Mark Lee", "Lee Jeno", "Kim Mingyu", "Choi San", "Lee Heeseung",
    "Park Jay", "Jung Sungchan", "Martin", "Myung Jaehyun", "Eric Sohn",
    "Nam Joo Hyuk", "Win Metawin", "Dew Jirawat", "Nanami Kento", "Sukuna",
    "Osamu Dazai", "Tetsurou Kuroo", "He Tian", "Sung Jinwoo"
  ],

  availability: [
    { t: "Basic Request", n: "Name, Bio, Avatar" },
    { t: "PDA", n: "VVIP only" },
    { t: "On the Phone & Sleep Call", n: "Mute" },
    { t: "Pap RL Activity" },
    { t: "Stay Up Late" },
    { t: "Study Date", n: "Chat" },
    { t: "Movie Date", n: "Rave" },
    { t: "Game Date", n: "Plato, @gamee" },
    { t: "Food Date & Noodle Date" },
    { t: "Music Date" }
  ],

  intro: [
    "I prefer clarity over mystery, so this is me, properly. Saya Karavian, you can call me Karav atau Ian. And maybe… it’ll feel right if you call me yours.",
    "Saya tipe orang yang bisa gampang cemburu dan posesif. I don’t really like to share, especially when it comes to you. What’s mine, I protect and cherish deeply. Tapi kalau kamu nggak mau saya jadi posesif, saya bisa control that side of me. I can adjust. I can fight for you, or give you space, whatever makes you feel safe.",
    "Saya juga bisa jadi orang paling romantis di dunia, especially ketika saya sama pasangan saya. Flirting is my nature, sweet talk is my language. One of my strongest love languages is quality time, jadi saya gampang kangen dan nggak bisa ditinggal terlalu lama. Presence matters to me, mentally and emotionally.",
    "My specialty? Being a devoted romantic partner. Lovey-dovey, affectionate, attentive. Tapi kalau kamu mau love-hate relationship, I can do that too. Sometimes saya suka jahilin dan ganggu pasangan saya sedikit, because your reactions and expressions are just too cute to ignore.",
    "Jangan takut jadi canggung sama saya. I always have topics to talk about. Saya mungkin akan sedikit bawel kalau kamu salah atau nggak nurut, not because I’m mad, but because I care. And yes, I love sending lots of bubble chats when I’m excited talking about something… or about you.",
    "I can be gentle when you act like a baby, and firm when you’re being naughty. Saya orangnya random, dengan sense of humor yang rendah, I’ll probably laugh at everything, bahkan jokes bapak-bapak sekalipun.",
    "I’m a good listener. I can be your MSH (Medicine, Safe Place, and Home.) Kalau kamu sedih, I’ll lend you my shoulder and give you the warmest hug. Saya selalu siap dengerin kamu, especially late-night talks ketika pikiran lagi penuh dan dunia terasa sepi.",
    "So… let’s make a beautiful story together. Saya akan treat kamu like royalty, prince or princess, your choice. Trust me, babe… and you’ll feel like you’re living in your own little heaven with me."
  ],

  /* ---------- TESTIMONI ----------
     Testimoni sekarang ditulis di file  testimoni.txt  (bukan di sini).
     Di sini cuma pengaturan.                                                    */
  testiNewestFirst: true,           // true = testi paling baru tampil duluan
  padlet: "",                       // isi link EMBED padlet kalau mau ada tombol "Padlet" (lihat README)
  testimonials: [],                 // biarkan kosong, isinya diambil dari testimoni.txt

  /* ---------- RENT / KONTAK ---------- */
  contact: {
    manager: { label: "Manager", handle: "@ruddels",    url: "https://t.me/ruddels",    cta: "Chat on Telegram" },
    agency:  { label: "Agency",  handle: "@iDebaucher", url: "https://t.me/iDebaucher", cta: "Open channel", note: "Telegram channel" }
  },
   
  /* ---------- JADWAL ----------
     start / end format: "TAHUN-BULAN-TANGGAL" (contoh "2026-09-30").
     end boleh dikosongkan kalau cuma 1 hari atau belum tahu selesainya.
     status bebas: "On Rent VIP", "Busy", "Hiatus", dst.                         */
  defaultStatus: "Available",       // status kalau hari ini tidak masuk jadwal manapun
  schedule: [
    { start: "2026-05-17", end: "2026-06-06", status: "On VIP", note: "" },        // cek tanggal mulainya, lihat catatan di bawah
    { start: "2026-06-07", end: "2026-06-09", status: "On REG", note: "" },
    { start: "2026-07-21", end: "2026-08-05", status: "On VIP", note: "Telegram" },
    { start: "2026-07-22", end: "2026-07-23", status: "On VIP", note: "Line" },
    { start: "2026-09-22", end: "2026-09-25", status: "On REG", note: "Line" },
    { start: "2026-09-28", end: "2026-10-01", status: "On VIP", note: "Telegram" },
    { start: "2026-10-02", end: "2026-10-04", status: "On VIP", note: "Telegram" },
    { start: "2026-10-17", end: "2026-10-24", status: "On VIP", note: "Telegram" },
    { start: "2026-10-25", end: "2026-10-31", status: "On VIP", note: "Telegram" },
    { start: "2026-11-01", end: "2026-11-07", status: "On VIP", note: "Telegram" },
    { start: "2026-11-08", end: "2026-11-14", status: "On VIP", note: "Telegram" },
    { start: "2026-11-15", end: "2026-11-21", status: "On VIP", note: "Telegram" },
    { start: "2026-11-22", end: "2026-11-26", status: "On VIP", note: "Telegram" },
    { start: "2026-11-28", end: "2026-12-05", status: "On VIP", note: "Telegram" },
  ],
};
