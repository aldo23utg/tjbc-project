# PT Tunas Jaya Bersinar Cemerlang (TJBC) — Arsitektur Struktur Folder User & Admin

Dokumen ini menjadi cetak biru (blueprint) pemisahan struktur folder **User (Publik)** dan **Admin** di dalam satu proyek Next.js (`next@16.3.1`, App Router) agar keduanya tidak saling tumpang tindih secara routing, layout, maupun komponen.

> **Catatan Kepatuhan:** Seluruh pengembangan tetap mengikuti aturan pada [`PROJECT_GUIDE.md`](./PROJECT_GUIDE.md) (hanya menggunakan Next.js App Router, TailwindCSS v4, GSAP, Lenis, dan token warna/tipografi dari `app/globals.css`).

---

## 1. Prinsip Pemisahan User vs Admin

1. **Route Groups di `app/`**: Menggunakan folder bertanda kurung — `(public)`, `(admin)`, dan `(auth)` — untuk memisahkan layout dan kode tanpa mengubah URL.
2. **Isolasi Layout**:
   - `app/layout.tsx` hanya memuat elemen global (`<html>`, `<body>`, font, `globals.css`, dan `ThemeProvider`).
   - Halaman **User** memakai `SmoothScroller` (Lenis), `Navbar`, dan `Footer`.
   - Halaman **Admin** memakai `AdminSidebar` dan `AdminHeader` tanpa Lenis agar scroll tabel dan sidebar tetap responsif.
   - Halaman **Login Admin** berdiri sendiri tanpa Navbar publik dan tanpa Sidebar admin.
3. **Pemisahan Komponen Berdasarkan Domain**:
   - Komponen bersama ditaruh di `components/ui/` dan `components/providers/`.
   - Komponen khusus user tetap di `components/layout/` dan `components/sections/`.
   - Semua komponen khusus dashboard admin dipusatkan di `components/admin/`.
4. **Proteksi Route Next.js 16**: Menggunakan `proxy.ts` di root proyek (pengganti `middleware.ts` pada Next.js 16) ditambah pengecekan sesi server di `app/(admin)/admin/layout.tsx`.

---

## 2. Struktur Folder Baru

```text
tjbc-project/
├── proxy.ts                                # [BARU] Proteksi akses route /admin/*
├── README.md                               # Dokumentasi struktur folder ini
├── PROJECT_GUIDE.md                        # Panduan tech stack & aturan styling
│
├── app/
│   ├── favicon.ico                         # Ikon aplikasi
│   ├── globals.css                         # Token tema, warna, & tipografi global
│   ├── layout.tsx                          # [UBAH] Root layout minimal (tanpa Navbar/Footer/Lenis)
│   │
│   ├── (public)/                           # [BARU] Grup halaman USER / Publik
│   │   ├── layout.tsx                      # [BARU] Layout user (SmoothScroller + Navbar + Footer)
│   │   ├── page.tsx                        # [PINDAH] Halaman beranda (URL: /)
│   │   └── [...slug]/
│   │       └── page.tsx                    # [PINDAH] Halaman /karir, /layanan, & form user
│   │
│   ├── (auth)/                             # [BARU] Grup halaman autentikasi (layout polos)
│   │   └── admin/
│   │       └── login/
│   │           ├── layout.tsx              # [BARU] Layout terpusat khusus form login
│   │           └── page.tsx                # [BARU] Halaman login admin (URL: /admin/login)
│   │
│   ├── (admin)/                            # [BARU] Grup halaman DASHBOARD ADMIN
│   │   └── admin/
│   │       ├── layout.tsx                  # [BARU] Layout dashboard (Sidebar + Topbar + cek auth)
│   │       ├── page.tsx                    # [BARU] Ringkasan dashboard (URL: /admin)
│   │       ├── layanan/
│   │       │   └── page.tsx                # [BARU] Kelola permintaan/jadwal layanan (URL: /admin/layanan)
│   │       ├── karir/
│   │       │   └── page.tsx                # [BARU] Kelola lowongan & data pelamar (URL: /admin/karir)
│   │       └── pengaturan/
│   │           └── page.tsx                # [BARU] Pengaturan akun & sistem admin (URL: /admin/pengaturan)
│   │
│   └── api/                                # [BARU - OPSIONAL] Endpoint API Route Handlers
│       ├── auth/
│       │   ├── login/route.ts              # [BARU] Proses login & pembuatan session cookie
│       │   └── logout/route.ts             # [BARU] Proses logout & hapus session cookie
│       ├── public/
│       │   ├── layanan/route.ts            # [BARU] Terima pengajuan form layanan dari user
│       │   └── karir/route.ts              # [BARU] Terima pengajuan lamaran kerja dari user
│       └── admin/
│           ├── layanan/route.ts            # [BARU] CRUD data layanan (khusus admin)
│           └── karir/route.ts              # [BARU] CRUD data lowongan & pelamar (khusus admin)
│
├── components/
│   ├── ui/                                 # Komponen UI dasar BERSAMA (dipakai User & Admin)
│   │   ├── aurora-background.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── icons.tsx
│   │   └── ThemeToggle.tsx
│   │
│   ├── providers/                          # Context Provider BERSAMA
│   │   └── ThemeProvider.tsx
│   │
│   ├── layout/                             # Kerangka layout khusus USER
│   │   ├── Footer.tsx
│   │   ├── LayoutShell.tsx
│   │   ├── Navbar.tsx
│   │   ├── ServiceCard.tsx
│   │   └── SmoothScroller.tsx
│   │
│   ├── sections/                           # Section halaman khusus USER
│   │   ├── landing-page/                   # Hero, VisiMisi, Layanan, Portofolio, Karir, Contact
│   │   ├── layanan/                        # Halaman layanan & seluruh form pengajuan user
│   │   └── karir/                          # Halaman karir & form lamar posisi
│   │
│   └── admin/                              # [BARU] Seluruh komponen khusus ADMIN
│       ├── layout/
│       │   ├── AdminShell.tsx              # [BARU] Wrapper state sidebar (collapse/mobile drawer)
│       │   ├── AdminSidebar.tsx            # [BARU] Navigasi menu samping dashboard admin
│       │   └── AdminHeader.tsx             # [BARU] Header atas (judul halaman, ThemeToggle, profil/logout)
│       ├── dashboard/
│       │   ├── StatCard.tsx                # [BARU] Kartu ringkasan metrik (total pesanan, pelamar, dll.)
│       │   └── RecentActivity.tsx          # [BARU] Daftar aktivitas/pengajuan terbaru
│       ├── tables/
│       │   ├── DataTable.tsx               # [BARU] Tabel generik untuk daftar pesanan & pelamar
│       │   └── StatusBadge.tsx             # [BARU] Penanda status (Baru, Diproses, Selesai, Ditolak)
│       └── forms/
│           └── LoginForm.tsx               # [BARU] Form login admin beserta validasi input
│
└── lib/
    ├── utils.ts                            # Fungsi utilitas bersama
    ├── auth.ts                             # [BARU] Verifikasi token/session & guard akses admin
    └── admin/                              # [BARU] Helper, tipe data, & query khusus admin
        ├── navigation.ts                   # [BARU] Konfigurasi daftar menu sidebar admin
        └── types.ts                        # [BARU] Definisi tipe TypeScript entitas admin
```

---

## 3. Rincian Isi Folder & Fungsi Setiap File

### A. Root Proyek

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `proxy.ts` | Baru | Menjalankan intersepsi request sebelum halaman dirender (konvensi Next.js 16 pengganti `middleware.ts`). Mengecek keberadaan cookie sesi pada route `/admin/:path*` dan mengarahkan ke `/admin/login` jika belum terautentikasi. |

---

### B. Folder `app/` (Root & Routing)

#### 1. Root Global (`app/`)

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `app/layout.tsx` | Diubah | Root layout paling luar. Hanya mengatur `<html lang="id">`, font (`Plus_Jakarta_Sans`, `Inter`, `JetBrains_Mono`), `globals.css`, script inisialisasi tema gelap/terang, dan `ThemeProvider`. Tidak lagi memuat `Navbar`, `Footer`, atau `SmoothScroller`. |
| `app/globals.css` | Tetap | Menyimpan seluruh token warna tema (light/dark), tipografi, dan custom utilities TailwindCSS v4 yang digunakan bersama oleh user dan admin. |

#### 2. Area User / Publik (`app/(public)/`)

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `app/(public)/layout.tsx` | Baru | Layout khusus pengunjung publik. Membungkus halaman user dengan `SmoothScroller` (Lenis) dan `LayoutShell` (`Navbar` & `Footer`). |
| `app/(public)/page.tsx` | Dipindah | Halaman utama/landing page perusahaan (URL: `/`). |
| `app/(public)/[...slug]/page.tsx` | Dipindah | Catch-all route untuk seluruh halaman publik (`/karir`, `/karir/lamar`, `/layanan`, dan form layanan). Karena route statis `/admin` selalu diprioritaskan oleh Next.js, file ini tidak akan bentrok dengan halaman admin. |

#### 3. Area Autentikasi Admin (`app/(auth)/admin/login/`)

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `app/(auth)/admin/login/layout.tsx` | Baru | Layout polos berpusat di tengah layar khusus untuk halaman login, tanpa Navbar publik dan tanpa Sidebar admin. |
| `app/(auth)/admin/login/page.tsx` | Baru | Halaman login admin (URL: `/admin/login`) yang merender `LoginForm`. |

#### 4. Area Dashboard Admin (`app/(admin)/admin/`)

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `app/(admin)/admin/layout.tsx` | Baru | Layout utama dashboard admin. Melakukan pengecekan sesi/role di sisi server (redirect ke `/admin/login` jika tidak valid) serta merender `AdminShell` (`AdminSidebar` + `AdminHeader`). |
| `app/(admin)/admin/page.tsx` | Baru | Halaman utama dashboard (URL: `/admin`) berisi ringkasan statistik pesanan layanan dan pelamar kerja terbaru. |
| `app/(admin)/admin/layanan/page.tsx` | Baru | Halaman manajemen permintaan layanan (General Cleaning, Kontrak Taman, OB, Satpam, Supir) untuk melihat detail dan memperbarui status. |
| `app/(admin)/admin/karir/page.tsx` | Baru | Halaman manajemen lowongan kerja dan daftar pelamar yang masuk dari form `/karir/lamar`. |
| `app/(admin)/admin/pengaturan/page.tsx` | Baru | Halaman pengaturan profil admin, ganti kata sandi, atau konfigurasi operasional. |

#### 5. API Route Handlers (`app/api/` — Opsional jika backend berada di Next.js)

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `app/api/auth/login/route.ts` | Baru | Memverifikasi kredensial admin dan menetapkan `HttpOnly` session cookie. |
| `app/api/auth/logout/route.ts` | Baru | Menghapus session cookie dan mengakhiri sesi admin. |
| `app/api/public/layanan/route.ts` | Baru | Menerima pengiriman data dari form layanan di sisi user. |
| `app/api/public/karir/route.ts` | Baru | Menerima pengiriman lamaran & CV dari form karir di sisi user. |
| `app/api/admin/layanan/route.ts` | Baru | Endpoint baca/ubah/hapus data permintaan layanan (wajib terproteksi verifikasi sesi admin). |
| `app/api/admin/karir/route.ts` | Baru | Endpoint baca/ubah/hapus data lowongan dan pelamar (wajib terproteksi verifikasi sesi admin). |

---

### C. Folder `components/`

#### 1. Shared & User (Sudah Ada)

| Folder | Status | Fungsi |
| :--- | :--- | :--- |
| `components/ui/` | Tetap | Komponen UI primitif yang dipakai bersama oleh halaman user dan admin (`button`, `card`, `badge`, `icons`, `ThemeToggle`). |
| `components/providers/` | Tetap | Provider global seperti `ThemeProvider.tsx`. |
| `components/layout/` | Tetap | Komponen kerangka halaman user (`Navbar`, `Footer`, `LayoutShell`, `SmoothScroller`, `ServiceCard`). |
| `components/sections/` | Tetap | Seluruh section dan form halaman user (`landing-page/`, `layanan/`, `karir/`). |

#### 2. Khusus Admin (`components/admin/`)

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `components/admin/layout/AdminShell.tsx` | Baru | Client Component pembungkus layout admin untuk mengelola state buka/tutup sidebar di layar mobile maupun desktop. |
| `components/admin/layout/AdminSidebar.tsx` | Baru | Menu navigasi samping dashboard admin (Dashboard, Layanan, Karir, Pengaturan) dengan indikator rute aktif. |
| `components/admin/layout/AdminHeader.tsx` | Baru | Bar bagian atas dashboard berisi tombol toggle sidebar mobile, judul halaman aktif, `ThemeToggle`, dan tombol logout. |
| `components/admin/dashboard/StatCard.tsx` | Baru | Komponen kartu KPI/statistik untuk menampilkan ringkasan angka pada halaman `/admin`. |
| `components/admin/dashboard/RecentActivity.tsx` | Baru | Menampilkan daftar ringkas pengajuan layanan atau pelamar terbaru di dashboard. |
| `components/admin/tables/DataTable.tsx` | Baru | Komponen tabel reusable dengan dukungan pencarian, filter status, dan tampilan responsif. |
| `components/admin/tables/StatusBadge.tsx` | Baru | Komponen label status pengajuan (misal: `Menunggu`, `Diproses`, `Selesai`, `Ditolak`) menggunakan token warna dari `app/globals.css`. |
| `components/admin/forms/LoginForm.tsx` | Baru | Form autentikasi admin (email/username & password) beserta penanganan pesan error dan loading state. |

---

### D. Folder `lib/`

| File | Status | Fungsi |
| :--- | :--- | :--- |
| `lib/utils.ts` | Tetap | Fungsi utilitas umum yang dapat digunakan di seluruh aplikasi. |
| `lib/auth.ts` | Baru | Helper manajemen sesi admin (membaca/memverifikasi cookie sesi, fungsi `requireAdminSession()` untuk Server Components & API Routes). |
| `lib/admin/navigation.ts` | Baru | Daftar terpusat item navigasi sidebar admin (label, href, ikon) agar mudah ditambah atau diubah. |
| `lib/admin/types.ts` | Baru | Definisi interface/type TypeScript khusus modul admin (pesanan layanan, data pelamar, status, akun admin). |

---

## 4. Ringkasan Urutan Implementasi

1. **Pisahkan Layout**: Pindahkan `SmoothScroller` + `LayoutShell` dari `app/layout.tsx` ke `app/(public)/layout.tsx`, lalu pindahkan `app/page.tsx` dan `app/[...slug]/page.tsx` ke `app/(public)/`.
2. **Buat Kerangka Admin**: Buat `components/admin/layout/*`, `lib/admin/navigation.ts`, serta `app/(admin)/admin/layout.tsx` dan `app/(admin)/admin/page.tsx`.
3. **Tambahkan Autentikasi**: Buat `app/(auth)/admin/login/page.tsx`, `lib/auth.ts`, dan `proxy.ts`.
4. **Bangun Modul Admin**: Implementasikan halaman `layanan`, `karir`, dan `pengaturan` beserta API Route Handlers yang dibutuhkan.

---

## 5. Menjalankan Proyek

```bash
npm run dev     # Menjalankan server development di http://localhost:3000
npm run build   # Memastikan build production & TypeScript bebas error
npm run lint    # Menjalankan pemeriksaan ESLint
```
