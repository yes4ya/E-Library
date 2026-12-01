// Data contoh untuk katalog (tanpa backend).
const covers = import.meta.glob("../assets/buku*.png", { eager: true, import: "default" });
const cover = (n) => covers[`../assets/buku${n}.png`];

export const CATEGORIES = ["Cerita Anak", "Pelajaran", "Pengetahuan"];
export const LEVELS = ["SD", "SMP", "SMA"];

export const BOOKS = [
  { id: "pak-boni", n: 1, title: "Pak Boni Penjaga Sekolah yang Sabar", category: "Cerita Anak", level: "SD", pages: 48, rating: 4.8, reads: 12400, year: 2024,
    desc: "Kisah hangat tentang Pak Boni yang selalu sabar menjaga sekolah, dan pelajaran tentang menghargai orang-orang di sekitar kita." },
  { id: "relawan-ciliwung", n: 2, title: "Menjadi Relawan di Sungai Ciliwung", category: "Cerita Anak", level: "SD", pages: 52, rating: 4.7, reads: 9800, year: 2024,
    desc: "Sekelompok sahabat bergotong royong membersihkan sungai dan belajar bahwa perubahan besar dimulai dari langkah kecil." },
  { id: "cerita-nina", n: 3, title: "Cerita Nina di Kelas Baru", category: "Cerita Anak", level: "SD", pages: 40, rating: 4.6, reads: 7600, year: 2023,
    desc: "Nina pindah ke sekolah baru. Bagaimana caranya mendapatkan teman dan berani tampil di depan kelas?" },
  { id: "petualangan-dion", n: 4, title: "Petualangan Dion si Penyanyi Cilik", category: "Cerita Anak", level: "SD", pages: 56, rating: 4.9, reads: 15200, year: 2024,
    desc: "Dion bermimpi tampil di panggung besar. Perjalanannya mengajarkan arti latihan, gugup, dan percaya diri." },
  { id: "sampah-plastik", n: 5, title: "Perang Melawan Sampah Plastik", category: "Pengetahuan", level: "SD", pages: 44, rating: 4.7, reads: 11300, year: 2023,
    desc: "Mengenal bahaya sampah plastik dan cara sederhana menguranginya di rumah maupun di sekolah." },
  { id: "mumtaz-arab", n: 6, title: "Mumtaz Bahasa Arab", category: "Pelajaran", level: "SMP", pages: 168, rating: 4.5, reads: 8900, year: 2024,
    desc: "Buku pelajaran Bahasa Arab dengan latihan percakapan, kosakata bergambar, dan evaluasi di setiap bab." },
  { id: "perjalanan-rana", n: 7, title: "Perjalanan Melukis Rana", category: "Cerita Anak", level: "SD", pages: 48, rating: 4.8, reads: 10100, year: 2024,
    desc: "Rana berkeliling desa mencari pemandangan terbaik untuk lomba melukis, dan menemukan hal yang lebih berharga." },
  { id: "bunga-balet", n: 8, title: "Kisah Bunga sang Penari Balet", category: "Cerita Anak", level: "SD", pages: 44, rating: 4.6, reads: 6800, year: 2023,
    desc: "Bunga berlatih keras untuk pertunjukan pertamanya. Cerita tentang ketekunan dan dukungan keluarga." },
  { id: "pelangi-literasi", n: 9, title: "Pelangi Literasi", category: "Pelajaran", level: "SD", pages: 132, rating: 4.6, reads: 13700, year: 2024,
    desc: "Buku pendamping literasi untuk melatih membaca, memahami bacaan, dan menulis kreatif." },
  { id: "seni-musik", n: 10, title: "Seni Musik", category: "Pelajaran", level: "SMP", pages: 120, rating: 4.4, reads: 5400, year: 2023,
    desc: "Teori musik dasar, mengenal alat musik, dan praktik bermain musik secara berkelompok." },
  { id: "pjok", n: 11, title: "PJOK: Pendidikan Jasmani, Olahraga, dan Kesehatan", category: "Pelajaran", level: "SD", pages: 144, rating: 4.5, reads: 9200, year: 2024,
    desc: "Materi olahraga, permainan, dan pola hidup sehat yang disajikan dengan ilustrasi menarik." },
  { id: "bu-ani", n: 12, title: "Bu Ani Guru Matematika yang Tegas", category: "Cerita Anak", level: "SD", pages: 48, rating: 4.7, reads: 8700, year: 2024,
    desc: "Di balik sikap tegasnya, Bu Ani punya cara unik membuat murid-muridnya jatuh cinta pada matematika." },
  { id: "mengenal-komodo", n: 13, title: "Mengenal Komodo", category: "Pengetahuan", level: "SD", pages: 36, rating: 4.9, reads: 16800, year: 2024,
    desc: "Fakta menarik tentang komodo, kadal raksasa asli Indonesia, dan upaya melestarikan habitatnya." },
  { id: "mengejar-bintang", n: 14, title: "Mengejar Bintang", category: "Pengetahuan", level: "SMP", pages: 60, rating: 4.8, reads: 10900, year: 2023,
    desc: "Petualangan seorang anak pecinta astronomi yang mengenal rasi bintang, planet, dan teleskop." },
  { id: "bupena-english", n: 15, title: "Bupena English for SMA/MA Grade XII", category: "Pelajaran", level: "SMA", pages: 196, rating: 4.6, reads: 14200, year: 2024,
    desc: "Buku penilaian Bahasa Inggris kelas XII lengkap dengan latihan soal berbasis komputer." },
  { id: "hari-ujian", n: 16, title: "Kesalahan Besar di Hari Ujian", category: "Cerita Anak", level: "SMP", pages: 52, rating: 4.5, reads: 7300, year: 2023,
    desc: "Satu keputusan keliru saat ujian membuat Raka belajar tentang kejujuran dan tanggung jawab." },
  { id: "ayunda", n: 18, title: "Ayunda si Seniman Cilik", category: "Cerita Anak", level: "SD", pages: 44, rating: 4.6, reads: 6200, year: 2024,
    desc: "Ayunda menyalurkan rasa ingin tahunya lewat seni, meski awalnya tidak semua orang mengerti." },
  { id: "gotong-royong", n: 19, title: "Kekuatan Gotong Royong", category: "Pengetahuan", level: "SD", pages: 40, rating: 4.7, reads: 8100, year: 2023,
    desc: "Mengapa gotong royong menjadi kekuatan bangsa Indonesia, lengkap dengan contoh di kehidupan sehari-hari." },
  { id: "robotika", n: 20, title: "Mengenal Dunia Robotika", category: "Pengetahuan", level: "SMP", pages: 72, rating: 4.9, reads: 12900, year: 2024,
    desc: "Pengantar robotika untuk pemula: sensor, motor, dan cara kerja robot sederhana." },
  { id: "beno-sekolah", n: 21, title: "Beno Ingin Sekolah Lagi", category: "Cerita Anak", level: "SD", pages: 48, rating: 4.8, reads: 9500, year: 2024,
    desc: "Beno harus berhenti sekolah untuk membantu keluarga. Kisah tentang harapan dan kepedulian teman." },
].map((b) => ({ ...b, cover: cover(b.n) }));

export const ALL_COVERS = Object.keys(covers)
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]))
  .map((k) => covers[k]);

export const formatReads = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(".", ",")} rb` : String(n));
