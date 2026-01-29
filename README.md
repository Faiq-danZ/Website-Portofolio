# Cybernetic Lab Portfolio

> Website portfolio modern dengan tema **Cybernetic Lab** - Menampilkan keahlian dalam Mekatronika, AI, dan Robotika dengan desain futuristik.

[![React](https://img.shields.io/badge/React-19.2.0-61dafb)]()
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4.17-38bdf8)]()
[![Vite](https://img.shields.io/badge/Vite-7.2.5-646cff)]()
[![Three.js](https://img.shields.io/badge/Three.js-0.182.0-black)]()

---

## Fitur Utama

### Fitur Unggulan

1. **Preloader Animasi** - Loading screen dengan animasi futuristik sebelum masuk ke halaman utama
2. **3D Elements** - Integrasi Three.js dengan React Three Fiber untuk elemen 3D interaktif
3. **Cybernetic Halo** - Efek visual halo dengan animasi yang memukau
4. **Grand Robotic Presence** - Tampilan visual robotik yang mengesankan
5. **Engineering Lab Section** - Showcase laboratorium teknik dengan desain cyberpunk
6. **Portfolio Showcase** - Galeri proyek dengan tampilan interaktif
7. **Journey Timeline** - Perjalanan karir dan pendidikan dalam format timeline
8. **System Status Marquee** - Status sistem real-time di bagian atas halaman
9. **Radar Chart** - Visualisasi kompetensi teknis dengan chart interaktif
10. **Glassmorphic Design** - Kartu dengan efek kaca blur dan border neon cyan

### Sistem Desain

- **Tema**: Dark Cybernetic Lab (100% dark theme)
- **Warna**: Cyan-400 (#22d3ee), Blue-500 (#3b82f6), Slate-950 (#020617)
- **Tipografi**: Inter/Montserrat untuk teks, JetBrains Mono untuk kode
- **Animasi**: Framer Motion dengan GPU acceleration
- **Ikon**: Lucide React & React Icons

---

## Teknologi yang Digunakan

| Teknologi             | Versi   | Kegunaan                      |
| --------------------- | ------- | ----------------------------- |
| **React**             | 19.2.0  | UI Framework                  |
| **Vite (Rolldown)**   | 7.2.5   | Build Tool                    |
| **Tailwind CSS**      | 3.4.17  | Utility-first CSS             |
| **Framer Motion**     | 12.29.2 | Animasi                       |
| **Three.js**          | 0.182.0 | Grafis 3D                     |
| **React Three Fiber** | 9.5.0   | React renderer untuk Three.js |
| **Recharts**          | 3.7.0   | Visualisasi Data              |
| **Lucide React**      | 0.563.0 | Library Ikon                  |
| **React Icons**       | 5.5.0   | Ikon Sosial Media             |

---

## Cara Memulai

### Prasyarat

- Node.js 18+
- npm atau yarn

### Instalasi

```bash
# Clone repository
git clone https://github.com/Faiq-danZ/personal-portfolio.git
cd personal-portfolio

# Install dependencies
npm install

# Jalankan server development
npm run dev

# Build untuk production
npm run build

# Preview build production
npm run preview
```

**Server Development**: `http://localhost:5173`

---

## Struktur Proyek

```
personal-portfolio/
├── src/
│   ├── App.jsx                 # Komponen utama
│   ├── App.css                 # Style kustom
│   ├── index.css               # Global dark theme
│   ├── main.jsx                # Entry point
│   ├── Preloader.jsx           # Animasi loading
│   ├── CyberneticHalo.jsx      # Efek halo cybernetic
│   ├── GrandRoboticPresence.jsx # Visual robotik 3D
│   ├── EngineeringLab.jsx      # Section lab teknik
│   ├── PortfolioShowcase.jsx   # Galeri proyek
│   ├── Journey.jsx             # Timeline perjalanan
│   ├── About.jsx               # Section tentang
│   ├── HolographicCore.jsx     # Efek holografik
│   ├── Logo.jsx                # Komponen logo
│   └── assets/                 # Aset statis
├── public/                     # File publik
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## Bagian-Bagian Website

### 1. Preloader

- Animasi loading futuristik
- Transisi smooth ke halaman utama

### 2. Hero Section

- System Status Marquee dengan info real-time
- Teks sambutan "Selamat datang di portfolio saya"
- Gradient text "Mekatronika & AI"
- Tombol CTA (primary cyan gradient + secondary outline)
- Ikon sosial media dengan hover glow

### 3. Cybernetic Halo & Grand Robotic Presence

- Elemen visual 3D dengan Three.js
- Animasi interaktif

### 4. Kompetensi Teknis

- Radar chart untuk visualisasi skill
- 6 kompetensi: Robotics, AI/ML, Electronics, Control Systems, Software Dev, CAD Design
- Progress bars dengan animasi

### 5. Skills & Expertise

- 3 kategori: AI & Data, Hardware, Web Development
- Kartu glassmorphic dengan hover effect
- Ikon dengan background cyan

### 6. Engineering Lab

- Showcase laboratorium teknik
- Desain cyberpunk futuristik

### 7. Portfolio Showcase

- Galeri proyek interaktif
- Badge teknologi
- Link eksternal ke proyek

### 8. Journey

- Timeline pendidikan dan karir
- Animasi scroll-triggered

### 9. About

- Informasi personal
- Skill dan minat

### 10. Footer / Kontak

- Quick links & sosial media
- Informasi kontak

---

## Palet Warna

```css
/* Background */
--bg-deep-obsidian: #020617; /* slate-950 */
--bg-mid-dark: #0f172a; /* slate-900 */
--bg-card: rgba(15, 23, 42, 0.6); /* slate-900/60 */

/* Aksen */
--accent-cyan: #06b6d4; /* cyan-500 */
--accent-cyan-light: #22d3ee; /* cyan-400 */
--accent-blue: #3b82f6; /* blue-500 */

/* Teks */
--text-primary: #cffafe; /* cyan-100 */
--text-secondary: #a5f3fc; /* cyan-200 */
--text-tertiary: #67e8f9; /* cyan-300 */

/* Border & Glow */
--border-default: rgba(6, 182, 212, 0.3); /* cyan-500/30 */
--border-hover: rgba(34, 211, 238, 0.5); /* cyan-400/50 */
--glow-shadow: rgba(6, 182, 212, 0.5); /* cyan-500/50 */
```

---

## Desain Responsif

- **Mobile** (<768px): Single column, kartu bertumpuk
- **Tablet** (768px - 1024px): Grid 2 kolom
- **Desktop** (>1024px): Layout penuh dengan max-width 6xl

**Teruji di**: Chrome, Firefox, Safari, Edge, Mobile browsers

---

## Aksesibilitas

- Kontras warna sesuai WCAG AA+
- Struktur HTML semantik
- Dukungan navigasi keyboard
- Focus states terdefinisi
- Ukuran font minimum 14px
- Target sentuh minimal 40px

---

## Troubleshooting

### Port sudah digunakan

```bash
# Kill process di port yang digunakan
npx kill-port 5173

# Atau gunakan port lain
npm run dev -- --port 3000
```

### Build gagal

```bash
# Bersihkan cache
rm -rf node_modules dist
npm install
npm run build
```

### Background putih muncul

Pastikan `src/index.css` memiliki:

```css
html,
body {
  background: linear-gradient(to bottom right, #020617, #0f172a, #020617);
  overflow-x: hidden;
}
```

---

## Lisensi

MIT License - Silakan gunakan portfolio ini sebagai inspirasi!

---

## Penulis

**Ahmad Faiq Zidane**

- GitHub: [@Faiq-danZ](https://github.com/Faiq-danZ)
- Lokasi: Purwakarta, Indonesia

---

## Ucapan Terima Kasih

- **Tailwind CSS** - Framework CSS utility-first
- **Framer Motion** - Library animasi
- **Three.js & React Three Fiber** - Grafis 3D
- **Recharts** - Visualisasi data
- **Lucide Icons** - Set ikon yang indah
- **Vite** - Build tool super cepat

---

**Dibuat dengan React + Tailwind + Framer Motion + Three.js**

**Cybernetic Lab Portfolio** - Dimana teknologi bertemu dengan seni!
