# Product Requirements Document (PRD)
## Platform Digital & Sistem Operasional PT Tunas Jaya Bersinar Cemerlang (TJBC)

| Atribut Dokumen | Detail |
| :--- | :--- |
| **Nama Proyek** | TJBC Corporate Platform & Operational Admin System (`tjbc-project`) |
| **Pemilik Produk** | PT Tunas Jaya Bersinar Cemerlang (TJBC) |
| **Versi Dokumen** | `v1.0.0` (Fullstack Specification) |
| **Tanggal Pembaruan** | 15 Desember 2026 |
| **Status Proyek Saat Ini** | Frontend UI & Kerangka Routing Selesai — Tahap Integrasi Database & Backend Produksi |
| **Basis Teknologi Utama** | Next.js 16.3.1 (App Router), React 19, TypeScript 5, TailwindCSS v4, GSAP, Lenis, PostgreSQL, S3-Compatible Object Storage |

---

## Daftar Isi

1. [Ringkasan Eksekutif & Konteks Bisnis](#1-ringkasan-eksekutif--konteks-bisnis)
2. [Tujuan Produk & Metrik Keberhasilan (KPI)](#2-tujuan-produk--metrik-keberhasilan-kpi)
3. [Persona Pengguna & Matriks Hak Akses (RBAC)](#3-persona-pengguna--matriks-hak-akses-rbac)
4. [Aturan Baku Teknologi & Arsitektur Sistem](#4-aturan-baku-teknologi--arsitektur-sistem)
5. [Analisis Kesenjangan Kode Saat Ini (Current State vs Target State)](#5-analisis-kesenjangan-kode-saat-ini-current-state-vs-target-state)
6. [Spesifikasi Fitur Lengkap — Area Publik / User](#6-spesifikasi-fitur-lengkap--area-publik--user)
7. [Spesifikasi Fitur Lengkap — Area Autentikasi & Dashboard Admin](#7-spesifikasi-fitur-lengkap--area-autentikasi--dashboard-admin)
8. [Kebutuhan & Perancangan Database (PostgreSQL)](#8-kebutuhan--perancangan-database-postgresql)
9. [Kebutuhan & Spesifikasi Backend, API, dan Object Storage](#9-kebutuhan--spesifikasi-backend-api-dan-object-storage)
10. [Alur Kerja Sistem (Sequence & State Workflows)](#10-alur-kerja-sistem-sequence--state-workflows)
11. [Kebutuhan Non-Fungsional (Keamanan, Performa, SEO, Aksesibilitas)](#11-kebutuhan-non-fungsional-keamanan-performa-seo-aksesibilitas)
12. [Roadmap Implementasi Bertahap](#12-roadmap-implementasi-bertahap)

---

## 1. Ringkasan Eksekutif & Konteks Bisnis

**PT Tunas Jaya Bersinar Cemerlang (TJBC)** adalah perusahaan penyedia jasa pengelolaan fasilitas (*facility management*), pembersihan profesional (*general cleaning*), perawatan taman & lanskap korporat, serta penyediaan tenaga kerja alih daya (*outsourcing* — Office Boy/Girl, Petugas Keamanan/Satpam bersertifikat Gada Pratama, dan Pengemudi Eksekutif/Operasional) yang berpusat di Cilandak, Jakarta Selatan dan melayani wilayah Jabodetabek.

Platform web **TJBC** dibangun sebagai satu aplikasi terpadu yang memisahkan dua ranah utama secara bersih:
1. **Portal Publik / Pelanggan & Pelamar (`/` , `/layanan/*` , `/karir/*`)**: Menampilkan profil korporasi berstandar editorial, katalog **7 layanan terstandar**, **6 formulir interaktif** penjadwalan pembersihan dan pengajuan kontrak tenaga kerja (lengkap dengan rincian multi-lantai, multi-ruangan, dan unggah foto lokasi), serta portal lowongan karir dan pengajuan lamaran kerja beserta unggah CV.
2. **Portal Operasional Internal / Admin (`/admin/login` , `/admin/*`)**: Menyediakan dashboard pemantauan KPI harian, manajemen siklus pengajuan jadwal & kontrak layanan klien, konversi pengajuan menjadi kontrak aktif, pengelolaan lowongan kerja (*job postings*), seleksi berkas pelamar kerja (*applicant tracking*), dan pengaturan sistem/akun administrator.

Dokumen PRD ini mendefinisikan **seluruh fitur fungsional dari hulu ke hilir** sekaligus **spesifikasi teknis database dan backend** yang dibutuhkan untuk mengubah antarmuka dan *stub* API saat ini menjadi sistem produksi yang utuh, aman, dan siap beroperasi.

---

## 2. Tujuan Produk & Metrik Keberhasilan (KPI)

### 2.1 Tujuan Bisnis & Operasional
1. **Digitalisasi Akuisisi Klien (B2B & B2C)**: Menggantikan pengumpulan spesifikasi awal yang tidak terstruktur di chat manual dengan formulir terstandar (data lantai, ruangan, foto area, luas taman, pola shift satpam, hingga kualifikasi SIM pengemudi).
2. **Sentralisasi Rekrutmen Tenaga Lapangan**: Memusatkan seluruh lamaran posisi operasional (`OPS-01`, `SEC-02`, `DRV-03`, dan posisi baru ke depan) beserta dokumen CV dalam satu basis data yang mudah difilter oleh tim HR.
3. **Transparansi SLA Tindak Lanjut**: Memastikan setiap pengajuan layanan dan lamaran kerja tercatat dengan kode referensi unik (`SRV-YYYY-NNNN` dan `APL-YYYY-NNNN`), memiliki jejak status yang jelas (`Menunggu` → `Diproses` → `Selesai` / `Ditolak`), dan dapat ditindaklanjuti dalam target SLA (maksimal 1×24 jam untuk layanan komersial dan 2 hari kerja untuk rekrutmen).

### 2.2 Metrik Keberhasilan (Success Metrics)
- **Waktu Respons Awal Admin**: < 4 jam kerja sejak pengajuan layanan masuk (`created_at` hingga perubahan status ke `Diproses` / klik tindak lanjut WhatsApp).
- **Tingkat Kelengkapan Data Survei Awal**: ≥ 90% pengajuan layanan masuk sudah menyertakan rincian cakupan (lantai/ruangan/luas/personel) sehingga mempercepat estimasi penawaran harga (*quotation*).
- **SLA Peninjauan Pelamar**: ≥ 95% berkas pelamar ditinjau dalam ≤ 2 hari kerja sesuai janji pada halaman konfirmasi lamaran.
- **Ketersediaan & Kecepatan Sistem**: Skor Lighthouse Performance ≥ 90 pada halaman publik dan waktu respons API p95 < 300 ms (di luar unggah berkas besar).

---

## 3. Persona Pengguna & Matriks Hak Akses (RBAC)

### 3.1 Persona Pengguna
1. **Klien Korporat / B2B (Building Manager, Head of GA, Procurement)**
   - *Kebutuhan*: Mengajukan kontrak jangka menengah-panjang (6–36 bulan) untuk Perawatan Taman, OB/OG, Satpam, Supir Perusahaan, atau General Cleaning gedung/lantai dengan kepastian legalitas, K3, dan BPJS.
2. **Klien Residensial / B2C (Pemilik Rumah / Townhouse)**
   - *Kebutuhan*: Mengatur jadwal General Cleaning untuk seluruh rumah multi-lantai atau ruangan spesifik (dapur, kamar mandi, kamar, gudang) secara praktis beserta unggah foto kondisi ruangan.
3. **Kandidat / Pencari Kerja (Tenaga Kebersihan, Satpam, Pengemudi)**
   - *Kebutuhan*: Melihat informasi lowongan resmi beserta jaminan kerja (BPJS & pelatihan) dan melamar cepat dari perangkat seluler maupun desktop dengan mengunggah CV.
4. **Administrator Operasional & HR TJBC**
   - *Kebutuhan*: Memantau pengajuan baru, melihat foto kondisi lokasi klien, mengunduh CV pelamar secara aman, memperbarui status pengajuan, mengelola kontrak aktif, serta membuka/menutup lowongan kerja.

### 3.2 Matriks Role-Based Access Control (RBAC)

| Modul / Aksi | Publik (Anonim) | `OPERATIONAL_ADMIN` | `HR_ADMIN` | `SUPER_ADMIN` |
| :--- | :---: | :---: | :---: | :---: |
| Melihat Landing Page, Katalog Layanan, & Lowongan Aktif | Ya | Ya | Ya | Ya |
| Mengirim Form Jadwal / Kontrak Layanan & Foto Lokasi | Ya | Ya | Ya | Ya |
| Mengirim Form Lamaran Kerja & Unggah CV | Ya | Ya | Ya | Ya |
| Login ke Dashboard `/admin` & Melihat Ringkasan KPI | Tidak | Ya | Ya | Ya |
| Melihat, Memfilter, & Mengubah Status Pengajuan Layanan | Tidak | Ya | Baca Saja | Ya |
| Mengelola Data Kontrak Aktif (`active_contracts`) | Tidak | Ya | Tidak | Ya |
| Melihat Pelamar, Mengunduh CV Privat, & Update Status Pelamar | Tidak | Baca Saja | Ya | Ya |
| Membuat, Mengubah, & Membuka/Menutup Lowongan Kerja | Tidak | Tidak | Ya | Ya |
| Mengubah Profil & Kata Sandi Sendiri | Tidak | Ya | Ya | Ya |
| Mengelola Akun Admin Lain & Pengaturan Global Sistem | Tidak | Tidak | Tidak | Ya |

---

## 4. Aturan Baku Teknologi & Arsitektur Sistem

### 4.1 Kepatuhan Mutlak Frontend (`PROJECT_GUIDE.md`)
Seluruh pengembangan sisi antarmuka pengguna (**Frontend**) wajib mematuhi batasan ketat berikut:
- **Framework**: Next.js `16.3.1` dengan **App Router** dan React `19.2.8` (TypeScript `5`).
- **Styling & Design Tokens**: TailwindCSS `v4` dengan seluruh token warna (Light/Dark) dan skala tipografi (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`) bersumber **hanya** dari `app/globals.css`. Dilarang menggunakan class warna utilitas acak bawaan Tailwind (seperti `bg-red-400` atau `text-blue-500`).
- **Animasi & Scroll**: GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`) untuk seluruh animasi masuk/interaksi (dengan penghormatan `prefers-reduced-motion`), dan **Lenis** (`SmoothScroller`) khusus pada grup halaman publik `(public)`.
- **Larangan Library UI/Styling Tambahan**: **Dilarang keras** memasang `framer-motion`, `lucide-react`, `radix-ui`, `next-themes`, `class-variance-authority`, `clsx`, `tailwind-merge`, atau pustaka komponen UI eksternal lainnya. Seluruh ikon menggunakan SVG kustom dan tema dikelola oleh `ThemeProvider` internal.

### 4.2 Rekomendasi Stack Backend & Infrastruktur
Batasan pada `PROJECT_GUIDE.md` ditujukan untuk menjaga kemurnian UI, styling, dan animasi. Untuk lapisan **Backend & Persistensi Data** di dalam Next.js Route Handlers (`app/api/*`) dan Server Components:
- **Runtime Backend**: Next.js 16 Route Handlers (`app/api/*`, Node.js runtime) + Server Functions internal di `lib/server/*`.
- **Database Utama**: **PostgreSQL 16+** (dapat di-host pada Supabase, Neon, Railway, atau VPS terkelola).
- **ORM / Query Layer**: **Drizzle ORM** + `postgres` (`pg`) atau **Prisma ORM** untuk *type-safety* penuh dari skema database ke TypeScript.
- **Validasi Skema & Payload**: **Zod** untuk validasi payload multipart/JSON di sisi server.
- **Autentikasi & Kriptografi**:
  - Hashing kata sandi: `Argon2id` (atau `bcryptjs` / Node `crypto.scrypt` bawaan tanpa dependensi tambahan).
  - Sesi Admin: Token sesi acak kriptografis (`crypto.randomBytes(32)`) yang disimpan dalam bentuk hash SHA-256 pada tabel `admin_sessions` dan dikirim melalui cookie `HttpOnly` bernama `tjbc_admin_session` (ditambah tanda tangan HMAC menggunakan Web Crypto API agar `proxy.ts` dapat memverifikasi format token dengan cepat).
- **Object Storage (Penyimpanan Berkas)**: **S3-Compatible Object Storage** (Cloudflare R2, AWS S3, atau Supabase Storage) dengan pemisahan *private bucket* untuk dokumen sensitif (CV pelamar & foto interior rumah/kantor klien) yang diakses melalui *Presigned URL* berbatas waktu.
- **Layanan Notifikasi (Opsional / Fase Lanjutan)**: SMTP / Resend API untuk notifikasi email ke tim internal & konfirmasi ke pemohon, serta integrasi WhatsApp Deep-Link / WhatsApp Business API Gateway.

### 4.3 Diagram Arsitektur Sistem

```mermaid
flowchart TD
    subgraph Client["Browser Pengguna & Admin"]
        PUB["Halaman Publik (public)\nLanding, Layanan, Form, Karir\n(GSAP + Lenis + Tailwind v4)"]
        AUTH["Halaman Login Admin (auth)\n/admin/login"]
        ADM["Dashboard Admin (admin)\n/admin, /layanan, /karir, /pengaturan\n(Native Scroll + DataTable)"]
    end

    subgraph NextApp["Next.js 16.3.1 App Server"]
        PROXY["proxy.ts\nIntersepsi & Guard /admin/*"]
        PUB_API["Public API Routes\nPOST /api/public/layanan\nPOST /api/public/karir\nGET /api/public/karir\nPOST /api/public/uploads/presign"]
        AUTH_API["Auth API Routes\nPOST /api/auth/login\nPOST /api/auth/logout\nGET /api/auth/me"]
        ADM_API["Protected Admin API Routes\n/api/admin/dashboard\n/api/admin/layanan/*\n/api/admin/kontrak/*\n/api/admin/karir/*\n/api/admin/lowongan/*\n/api/admin/pengaturan/*"]
        SVC["Service & Validation Layer\nZod Schemas + Auth Guard + Code Generator"]
    end

    subgraph DataLayer["Persistensi & Layanan Eksternal"]
        PG[("PostgreSQL 16+\n12 Tabel Relasional")]
        S3[("Private Object Storage (S3/R2)\nBucket: service-photos & applicant-cvs")]
        NOTIF["Email SMTP & WhatsApp Deep-Link / Webhook"]
    end

    PUB --> PUB_API
    AUTH --> AUTH_API
    ADM --> PROXY --> ADM_API
    PUB_API --> SVC
    AUTH_API --> SVC
    ADM_API --> SVC
    SVC --> PG
    SVC --> S3
    PUB -- "Presigned PUT Upload" --> S3
    ADM -- "Presigned GET Preview/Download" --> S3
    SVC --> NOTIF
```

---

## 5. Analisis Kesenjangan Kode Saat Ini (Current State vs Target State)

Berdasarkan audit kode proyek saat ini, berikut adalah pemetaan kondisi eksisting dan penyempurnaan wajib yang diatur oleh PRD ini:

| Area | Kondisi Eksisting di Repositori | Kebutuhan Penyelesaian (Target Produksi) |
| :--- | :--- | :--- |
| **Proteksi Route Admin (`proxy.ts` & `admin/layout.tsx`)** | `proxy.ts` baru mengalihkan `/admin/login` ke `/admin` jika cookie ada, namun belum memblokir `/admin/*` ketika cookie kosong. `app/(admin)/admin/layout.tsx` masih memanggil `getAdminUserOrDefault()` sehingga pengunjung tanpa login masih bisa melihat UI admin dengan user default. | `proxy.ts` wajib mengarahkan akses `/admin/:path*` (selain `/admin/login`) tanpa cookie valid ke `/admin/login?next=...`. `admin/layout.tsx` wajib memanggil `requireAdminSession()`. |
| **Keamanan Sesi (`lib/auth.ts`)** | Kredensial masih berupa perbandingan string terhadap env/default (`admin@tjbc.co.id` / `admin123`) dan cookie hanya berisi objek JSON yang di-*encode* `base64url` tanpa tanda tangan kriptografis. | Validasi terhadap tabel `admin_users` (hash Argon2id/scrypt), pencatatan sesi di tabel `admin_sessions`, penandatanganan HMAC-SHA256, serta tombol **Logout** aktif di `AdminHeader` / `AdminSidebar`. |
| **Identitas Pemohon pada 6 Form Layanan** | Form `AturJadwalForm`, `AturJadwalRumahForm`, `KontrakTamanForm`, `KontrakObForm`, `KontrakSatpamForm`, dan `KontrakSupirForm` sudah memiliki input teknis layanan yang lengkap, tetapi belum mengumpulkan **Nama Klien/Perusahaan, Nama PIC, Nomor WhatsApp, Email, Kota/Area, dan Tanggal Pelaksanaan/Mulai**, serta belum mengirim request `fetch` ke `/api/public/layanan`. | Menambahkan seksi standar **"Informasi Pemohon & Jadwal/Lokasi"** pada ke-6 form layanan dan menghubungkan event `onSubmit` ke `POST /api/public/layanan` beserta unggah foto lokasi. |
| **Form Lamaran Kerja (`LamarPosisi.tsx`)** | State submit masih lokal (`setSubmitted(true)`) dan file CV baru disimpan sebatas nama file di state React. | Mengunggah file CV ke Object Storage dan mengirim biodata + referensi file ke `POST /api/public/karir`, lalu menampilkan kode registrasi `APL-YYYY-NNNN`. |
| **Data Halaman Admin & Karir** | `AdminDashboardPage`, `AdminLayananPage`, `AdminKarirPage`, dan daftar lowongan `Karir.tsx` masih menggunakan konstanta array statis (`SAMPLE_SERVICE_REQUESTS`, `SAMPLE_APPLICANTS`, `jobOpenings`). | Seluruh data diambil secara dinamis dari PostgreSQL dengan dukungan filter status, pencarian server/client, halaman/drawer detail pengajuan, perubahan status, dan CRUD lowongan kerja. |

---

## 6. Spesifikasi Fitur Lengkap — Area Publik / User

### 6.1 Kerangka Navigasi, Tema, & Tata Letak Publik (`FR-PUB-01`)
1. **Isolasi Layout Publik (`app/(public)/layout.tsx`)**:
   - Mengaktifkan `SmoothScroller` berbasis **Lenis** (`duration: 1.2`).
   - Membungkus konten dengan `LayoutShell` yang menampilkan `Navbar` dan `Footer` pada halaman eksplorasi (`/`, `/layanan`, `/karir`), serta **menyembunyikan** `Navbar` dan `Footer` utama secara otomatis pada *Focused Task Flow* (`/layanan/*` dan `/karir/lamar`) yang digantikan oleh *Contextual Top Bar* (`← Kembali ke Layanan/Karir` + logo `TJBC.`).
2. **Floating Glassmorphic Navbar (`Navbar.tsx`)**:
   - Menu utama: `Beranda` (`01`), `Layanan` (`02`), `Karir` (`03`), tombol aksi `Hubungi Kami` (`/#kontak`), serta `ThemeToggle`.
   - *Mobile Drawer* responsif dengan penguncian scroll body, pemilih tampilan tema, dan kartu **Pusat Bantuan** (Senin–Jumat 08:00–17:00 WIB) berisi pintasan langsung `WhatsApp` (`+62 812-9400-7820`) dan `Telepon` (`(021) 7883-4510`).
3. **Manajemen Tema (`ThemeProvider` & `ThemeToggle`)**:
   - Mendukung 3 preferensi: `Light`, `Dark`, dan `System` yang disimpan pada `localStorage` (`tjbc-theme`) dengan *inline script* anti-FOUC (*flash of unstyled content*) pada `<head>`.
4. **Floating WhatsApp Button**:
   - Tombol melayang di kanan bawah layar pada `/`, `/layanan`, dan `/karir` untuk konsultasi instan ke nomor komersial TJBC.

### 6.2 Halaman Beranda / Landing Page (`FR-PUB-02` — URL: `/`)
Terdiri atas 6 seksi berurutan dengan animasi scroll GSAP:
1. **Hero Section**: Headline proposisi nilai TJBC, sub-deskripsi operasional Jabodetabek, CTA `Hubungi Kami` (`#kontak`) & `Layanan Kami` (`/layanan`), serta visual tim operasional dengan label `OPERASIONAL TERSTANDAR / JABODETABEK`.
2. **Visi & Misi Section (`/#tentang`)**: Pernyataan visi *sticky* di kolom kiri dan 5 poin misi perusahaan bernomor `01`–`05` (SOP terukur & audit berkala, sertifikasi SDM, peralatan ramah lingkungan, kepatuhan hukum & K3/BPJS, efisiensi kemitraan jangka panjang).
3. **Cakupan Layanan Section (`/#layanan`)**: Ringkasan 3 pilar bisnis utama:
   - `01. General Cleaning` (Tag: `SOP BERSTANDAR K3`)
   - `02. Perawatan Taman` (Tag: `PEMELIHARAAN BERKALA`)
   - `03. Perusahaan Alih Daya` (Tag: `LEGALITAS & BPJS PENUH`)
4. **Portofolio & Ulasan Klien (`/#portofolio`)**: Carousel testimoni klien korporat dengan indikator posisi (`01 / 04`) dan navigasi sebelumnya/berikutnya (data awal di-*seed* ke tabel `client_testimonials` dan dapat dikelola dari panel admin).
5. **Banner Karir (`/#karir`)**: Seksi aksen biru korporat berlatar grid arsitektural dengan CTA menuju `/karir`.
6. **Hubungi Kami (`/#kontak`)**: Alamat kantor pusat (Gedung Graha Cemerlang Lt. 4, Jl. TB Simatupang Kav. 18, Jakarta Selatan), baris kontak interaktif dengan fitur **Salin ke Clipboard** (`Salin` → `Tersalin`) untuk Email, Telepon Kantor, dan WhatsApp Komersial, tabel jam operasional (Senin–Jumat, Sabtu Tim Operasional, Minggu/Libur Tutup), serta embed peta interaktif Google Maps dengan tautan `BUKA PETA`.

### 6.3 Halaman Katalog 7 Layanan (`FR-PUB-03` — URL: `/layanan`)
Menampilkan seluruh 7 lini layanan TJBC:
1. **Layanan 01 — `General Cleaning (Cakupan Besar)`** (Badge: `GEDUNG PENUH`):
   - Pembersihan terpadu satu gedung penuh.
   - Komponen *collapsible* (`<details>`) **"SEKTOR YANG DILAYANI"** yang memuat 24 sektor properti: *Perusahaan, Cafe, Rumah Sakit, Bank, Stasiun, Terminal, Bandara, Hotel / Resort, Villa / Guesthouse, Apartemen, Mall, Supermarket / Minimarket, Showroom / Dealer, Restoran, Gudang (Warehouse), Sekolah, Kampus, Lembaga Kursus / Bimbel, Puskesmas, Apotek, Gym, Bioskop, Salon / Spa / Klinik Kecantikan, Gedung Serbaguna*.
   - Tombol aksi: `Konsultasikan Layanan` (mengarahkan ke WhatsApp dengan teks pra-isi spesifik layanan, serta secara opsional mencatat klik konsultasi).
2. **Layanan 02 s.d. 07 (Grid 2 Kolom)**:
   - Setiap kartu memiliki dua CTA: tombol sekunder `Konsultasikan Layanan` (WhatsApp dengan nama layanan terisi otomatis) dan tombol utama (`Atur Jadwal` untuk layanan 02–03 atau `Ajukan Kontrak` untuk layanan 04–07).

### 6.4 Spesifikasi Keenam Formulir Pengajuan Layanan (`FR-PUB-04` s.d. `FR-PUB-09`)

#### Blok Wajib Bersama: Identitas Pemohon & Lokasi/Jadwal (Berlaku pada Seluruh Form 02–07)
Untuk memastikan setiap pengajuan dapat diproses di Dashboard Admin (`/admin/layanan`) dan dihubungi kembali melalui WhatsApp, setiap form wajib menyertakan field standar berikut:
- `clientName` (teks, wajib): Nama Perusahaan / Institusi (atau Nama Pemilik Rumah untuk layanan residensial).
- `picName` (teks, wajib): Nama Penanggung Jawab (PIC) yang dapat dihubungi.
- `clientPhone` (telepon, wajib): Nomor WhatsApp aktif (validasi format nomor telepon Indonesia `08...` atau `+628...`).
- `clientEmail` (email, opsional untuk rumah, wajib untuk kontrak korporat): Alamat email untuk pengiriman penawaran resmi (*quotation*).
- `cityArea` (pilihan/teks, wajib): Wilayah Kota/Kabupaten (mis. Jakarta Selatan, Jakarta Pusat, Jakarta Barat, Jakarta Timur, Jakarta Utara, Tangerang/Tangsel, Bekasi, Depok, Bogor, Cikarang).
- `fullAddress` (textarea, wajib): Alamat lengkap gedung/hunian objek layanan.
- `preferredDate` (tanggal, wajib): Tanggal rencana pengerjaan / survei lokasi / estimasi mulai kontrak (minimal H+1 dari tanggal pengajuan).

#### Rincian Field Teknis Spesifik per Formulir Layanan

| Kode & Route | Nama Formulir | Field & Aturan Bisnis Spesifik |
| :--- | :--- | :--- |
| **`FR-PUB-04`**<br>`/layanan/atur-jadwal` | **General Cleaning — Cakupan Kecil** (`AturJadwalForm`) | 1. **Jenis Pembersihan** (`cleaningScope`): Radio `lantai` (*Lantai Gedung / Multi Lantai*) atau `ruangan` (*Ruangan / Area Spesifik*).<br>2. **Jika `lantai`**: Stepper `Jumlah Lantai` (`1–20`). Untuk setiap lantai `01..N`: input `Jumlah Ruangan` (`1–20`). Untuk setiap ruangan di lantai tersebut: `Nama Ruangan` (wajib), `Deskripsi Ruangan` (wajib), `Gambar Ruangan` (opsional/disarankan, JPG/PNG/WEBP maks. 5 MB/foto).<br>3. **Jika `ruangan`**: Stepper `Jumlah Ruangan` (`1–20`). Untuk setiap ruangan `01..N`: `Nama Ruangan` (wajib), `Deskripsi Ruangan` (wajib), `Gambar Ruangan` (JPG/PNG/WEBP maks. 5 MB/foto). |
| **`FR-PUB-05`**<br>`/layanan/atur-jadwal-rumah` | **General Cleaning — Residensial / Rumah** (`AturJadwalRumahForm`) | 1. **Jenis Pembersihan** (`residentialScope`): Dropdown `seluruh` (*Seluruh Rumah*) atau `ruangan` (*Ruangan Tertentu*).<br>2. **Jika `seluruh`**: Stepper `Jumlah Lantai` (`1–10`). Tiap lantai memiliki `Jumlah Ruangan` (`1–20`), dan tiap ruangan memiliki `Nama Ruangan` (wajib), `Deskripsi Ruangan` (wajib), serta `Gambar Ruangan` (JPG/PNG/WEBP maks. 5 MB).<br>3. **Jika `ruangan`**: Stepper `Total Ruangan` (`1–20`). Tiap ruangan memiliki dropdown `Nama/Tipe Ruangan` (`Gudang`, `Kamar`, `Dapur`, `Kamar Mandi`, `Ruang Keluarga`, `Teras / Lainnya`), `Deskripsi Ruangan` (wajib), dan `Gambar Ruangan` (JPG/PNG/WEBP maks. 5 MB). |
| **`FR-PUB-06`**<br>`/layanan/kontrak-taman` | **Kontrak Perawatan Taman** (`KontrakTamanForm`) | 1. `Luas Taman (m²)` (`gardenAreaM2`): Angka numerik `≥ 1` (wajib).<br>2. `Durasi Kontrak` (`durationMonths`): Pilihan `6`, `12`, `24`, atau `36` bulan.<br>3. `Jumlah Pekerja` (`workerCount`): Stepper `1–50` orang (default `2`).<br>4. `Gambar Taman`: Unggah multi-file (`1–10` foto area taman, JPG/PNG/WEBP maks. 5 MB/file) dengan daftar berkas terpilih dan tombol `Hapus` per item. |
| **`FR-PUB-07`**<br>`/layanan/kontrak-ob` | **Kontrak Office Boy / Girl** (`KontrakObForm`) | 1. `Durasi Bekerja` (`durationMonths`): Pilihan `6`, `12`, `24`, atau `36` bulan.<br>2. `Jumlah Lantai` (`floorCount`): Angka `1–50` (wajib).<br>3. `Jumlah Pekerja` (`workerCount`): Angka `1–50` personel OB/OG (wajib).<br>4. `Jumlah Ruangan` (`roomCount`): Stepper `1–30`. Menghasilkan slot dinamis `Gambar Ruangan 01..N` (opsional nama ruangan + unggah foto JPG/PNG/WEBP maks. 5 MB per ruangan). |
| **`FR-PUB-08`**<br>`/layanan/kontrak-satpam` | **Kontrak Satpam / Security** (`KontrakSatpamForm`) | 1. `Durasi Bekerja` (`durationMonths`): Pilihan `6`, `12`, `24`, atau `36` bulan.<br>2. `Jenis Objek Pengamanan` (`propertyType`): `Gedung Perkantoran`, `Pabrik / Gudang`, `Perumahan / Cluster`, `Hotel / Mall / Komersial`, `Sekolah / Kampus / Rumah Sakit`.<br>3. `Jumlah Pos Jaga` (`guardPostCount`): Angka `1–30` (wajib).<br>4. `Jumlah Personel` (`workerCount`): Angka `1–100` (wajib).<br>5. `Pola Shift Penjagaan` (`shiftPattern`): `3 Shift (8 Jam / 24 Jam)`, `2 Shift (12 Jam / 24 Jam)`, `1 Shift (Jam Operasional)`.<br>6. `Kualifikasi Sertifikasi` (`certificationLevel`): `Gada Pratama + KTA Aktif`, `Gada Madya (Danru / Koordinator)`, `Kombinasi Danru & Anggota`.<br>7. `Lokasi Penempatan & Catatan` (`clientNotes`): Textarea rincian akses/patroli (wajib). |
| **`FR-PUB-09`**<br>`/layanan/kontrak-supir` | **Kontrak Supir Perusahaan** (`KontrakSupirForm`) | 1. `Durasi Bekerja` (`durationMonths`): Pilihan `6`, `12`, `24`, atau `36` bulan.<br>2. `Kategori Pengemudi` (`driverCategory`): `Supir Eksekutif / Direksi`, `Supir Operasional Kantor`, `Supir Logistik / Niaga`.<br>3. `Jenis SIM Wajib` (`requiredSim`): `SIM A`, `SIM B1`, `SIM B2`.<br>4. `Jumlah Supir` (`workerCount`): Angka `1–50` (wajib).<br>5. `Transmisi Armada` (`transmissionType`): `Matic & Manual`, `Matic (Otomatis)`, `Manual`.<br>6. `Area Rute & Jam Operasional` (`operationalRouteHours`): Textarea cakupan rute dan jam kerja (wajib). |

- **Perilaku Pasca-Submit (Seluruh Form 02–07)**:
  - Menampilkan state sukses (`JADWAL DIAJUKAN` atau `PENGAJUAN KONTRAK DITERIMA`), **Kode Referensi Pengajuan** (mis. `SRV-2026-0014`) yang dapat disalin pengguna, ringkasan pengajuan dinamis, serta tombol `Kembali ke Menu Layanan`.

### 6.5 Halaman Karir & Formulir Lamaran Kerja (`FR-PUB-10` & `FR-PUB-11`)
1. **Halaman Daftar Lowongan (`/karir`)**:
   - Menampilkan Hero Karir beserta 3 Jaminan Karyawan (*BPJS Kesehatan & Ketenagakerjaan Penuh*, *Pelatihan Teknis & Sertifikasi Resmi*, *Jenjang Karier Supervisor Lapangan*).
   - Menampilkan daftar lowongan kerja berstatus `OPEN` dari database secara dinamis beserta penghitung jumlah posisi aktif (mis. `03 POSISI AKTIF`).
   - Setiap kartu menampilkan Kode Posisi (mis. `KODE / OPS-01`), Tipe Ikatan Kerja (`FULL-TIME`), Judul Posisi, Lokasi Penempatan, Deskripsi & Kualifikasi, serta CTA `Lamar Posisi Ini` yang mengarah ke `/karir/lamar?posisi=<apply_role_label>&kode=<job_code>`.
2. **Formulir Lamaran Kerja (`/karir/lamar`)**:
   - *Focused Task Flow* tanpa Navbar/Footer utama.
   - Field input:
     1. `Posisi yang dilamar` (`readOnly` jika berasal dari tautan lowongan spesifik, atau dropdown posisi aktif jika diakses langsung tanpa query parameter yang cocok).
     2. `Nama Lengkap` (wajib, 3–150 karakter).
     3. `Nomor WhatsApp` (wajib, format nomor HP valid).
     4. `Alamat Email` (wajib, format email valid).
     5. `Tanggal Lahir & Usia` (wajib — mendukung input tanggal lahir + kalkulasi usia otomatis maupun format teks tervalidasi).
     6. `Domisili Saat Ini` (wajib, mis. `Jakarta Selatan`).
     7. `Upload CV` (wajib): Area *drag-and-drop* dan pemilih berkas dengan format yang diizinkan `.pdf`, `.doc`, `.docx`, `.jpg`, `.jpeg` dan ukuran maksimal **10 MB**.
   - State Sukses (`LAMARAN DITERIMA`): Menampilkan kode registrasi lamaran (`APL-YYYY-NNNN`), informasi SLA peninjauan dalam 2 hari kerja melalui WhatsApp, dan tautan kembali ke `/karir`.

---

## 7. Spesifikasi Fitur Lengkap — Area Autentikasi & Dashboard Admin

### 7.1 Autentikasi & Proteksi Sesi (`FR-ADM-01` — URL: `/admin/login`)
1. **Halaman Login Terisolasi**:
   - Menggunakan layout polos terpusat (`app/(auth)/admin/login/layout.tsx`) tanpa Navbar publik dan tanpa Sidebar admin.
   - Input `Email Admin` dan `Kata Sandi`, tombol `Masuk ke Dashboard` dengan *loading state* `Memverifikasi...`, alert error jika kredensial salah atau akun dinonaktifkan, serta dukungan parameter redirect `?next=/admin/...` (divalidasi ketat hanya mengizinkan path internal `/admin*` untuk mencegah *Open Redirect*).
2. **Intersepsi `proxy.ts` & Server Session Guard**:
   - `proxy.ts` mengecek keberadaan dan integritas tanda tangan cookie `tjbc_admin_session` pada seluruh request `/admin/:path*`:
     - Jika belum login dan mengakses `/admin/*` (selain `/admin/login`), redirect `307` ke `/admin/login?next=<pathname>`.
     - Jika sudah login dan mengakses `/admin/login`, redirect `307` ke `/admin`.
   - `app/(admin)/admin/layout.tsx` memvalidasi sesi aktif ke database melalui `requireAdminSession()`.
3. **Logout**:
   - Tombol `Keluar` pada `AdminHeader` / `AdminSidebar` memanggil `POST /api/auth/logout`, mencabut sesi di tabel `admin_sessions` (`revoked_at = NOW()`), menghapus cookie `tjbc_admin_session`, dan mengarahkan pengguna ke `/admin/login`.

### 7.2 Dashboard Utama Operasional (`FR-ADM-02` — URL: `/admin`)
1. **Kartu Metrik Utama (4 `StatCard` Real-Time)**:
   - `01 / PENGAJUAN — Permintaan Layanan`: Total seluruh pengajuan layanan + teks pembantu jumlah pengajuan berstatus `Menunggu` konfirmasi admin.
   - `02 / KONTRAK — Kontrak Aktif`: Total kontrak berstatus `ACTIVE` pada tabel `active_contracts` (gedung, taman, OB, satpam, supir).
   - `03 / REKRUTMEN — Pelamar Baru`: Total lamaran kerja masuk (atau dalam 30 hari terakhir) + jumlah berkas berstatus `Menunggu` yang belum ditinjau.
   - `04 / KARIR — Lowongan Terbuka`: Jumlah lowongan aktif (`status = 'OPEN'`) beserta daftar kode posisi aktif (mis. `OPS-01, SEC-02 & DRV-03 aktif`).
2. **Feed Aktivitas Terbaru (`RecentActivity`)**:
   - Menampilkan 10 entri aktivitas terbaru lintas modul (`Layanan` dan `Karir`) dari tabel `audit_activity_logs` / gabungan pengajuan terbaru lengkap dengan kode referensi (`SRV-...` / `APL-...`), judul ringkas, waktu relatif/WIB, `StatusBadge`, dan tautan langsung ke detail item tersebut.
3. **Pintasan Modul**: Navigasi cepat ke Modul Layanan, Modul Rekrutmen, dan Pengaturan Akun.

### 7.3 Manajemen Permintaan & Kontrak Layanan (`FR-ADM-03` — URL: `/admin/layanan`)
1. **Tabel Data Pengajuan (`DataTable`)**:
   - Kolom utama: `Kode` (`SRV-YYYY-NNNN`), `Klien` (Nama Perusahaan/Pemilik & PIC), `Jenis Layanan`, `Lokasi` (`city_area`), `Jadwal` (`preferred_date`), `Status` (`StatusBadge`: `Menunggu`, `Diproses`, `Selesai`, `Ditolak`), dan `Aksi` (`Lihat Detail`).
   - Filter & Pencarian:
     - Pencarian teks bebas berdasarkan kode pengajuan, nama klien/PIC, nomor WhatsApp, atau lokasi.
     - Filter tab/dropdown berdasarkan `Status` (`Semua`, `Menunggu`, `Diproses`, `Selesai`, `Ditolak`) dan `Kategori Layanan` (`02` s.d. `07`).
     - Paginasi server-side (default 20 baris/halaman) dan tombol **Ekspor CSV**.
2. **Panel / Halaman Detail Pengajuan Layanan**:
   - Menampilkan identitas lengkap pemohon, alamat lengkap lokasi, dan tombol **Hubungi Klien via WhatsApp** (membuka `wa.me/<nomor>` dengan template pesan konfirmasi otomatis berisi nama klien, kode `SRV-...`, dan jenis layanan).
   - Menampilkan spesifikasi teknis sesuai jenis layanan:
     - *GC Cakupan Kecil / Rumah*: Hierarki Lantai → Ruangan → Deskripsi → Galeri pratinjau foto setiap ruangan.
     - *Kontrak Taman*: Luas area ($\text{m}^2$), durasi bulan, jumlah pekerja, dan galeri multi-foto taman.
     - *Kontrak OB*: Durasi bulan, jumlah lantai, jumlah ruangan, jumlah pekerja, dan galeri foto ruangan.
     - *Kontrak Satpam*: Durasi bulan, objek pengamanan, pos jaga, jumlah personel, pola shift, sertifikasi, dan catatan lokasi.
     - *Kontrak Supir*: Durasi bulan, kategori pengemudi, jenis SIM, jumlah supir, transmisi armada, dan rute/jam operasional.
   - **Manajemen Status & Catatan Internal**:
     - Ubah status (`Menunggu` → `Diproses` → `Selesai` / `Ditolak`) disertai input `Catatan Admin` (`admin_notes`) dan pencatatan otomatis ke `audit_activity_logs`.
   - **Konversi ke Kontrak Aktif**:
     - Untuk pengajuan bertipe `CONTRACT` yang disetujui (`Selesai`), admin dapat menekan **"Aktifkan sebagai Kontrak"** untuk mengisi tanggal mulai, tanggal berakhir, jumlah personel ditempatkan, dan nilai kontrak bulanan (opsional) ke tabel `active_contracts` sehingga metrik `Kontrak Aktif` di Dashboard selalu akurat.
   - **Tab Kontrak Aktif**: Daftar kontrak yang sedang berjalan beserta indikator masa berlaku (peringatan perpanjangan H-30 sebelum `end_date`).

### 7.4 Manajemen Karir, Pelamar & Lowongan (`FR-ADM-04` — URL: `/admin/karir`)
Modul ini memiliki dua sub-tab terintegrasi:
1. **Sub-Tab A: Data Pelamar (`Job Applications`)**:
   - Tabel daftar pelamar dengan kolom: `Kode` (`APL-YYYY-NNNN`), `Nama Pelamar`, `Posisi Dilamar`, `Domisili`, `Kontak` (WhatsApp), `Tanggal Masuk`, `Status` (`Menunggu`, `Diproses`, `Selesai`, `Ditolak`), dan `Aksi`.
   - Filter berdasarkan Posisi/Kode Lowongan, Status Seleksi, dan pencarian nama/nomor telepon/domisili.
   - **Drawer / Halaman Detail Pelamar**:
     - Biodata lengkap pelamar (Nama, Posisi, WhatsApp, Email, Tanggal Lahir & Usia, Domisili).
     - **Pratinjau & Unduh CV Aman**: Mengakses berkas CV dari private bucket melalui *Presigned GET URL* yang kedaluwarsa dalam 15 menit.
     - **Tombol Undang Interview via WhatsApp**: Membuka chat WhatsApp pelamar dengan template undangan wawancara resmi TJBC.
     - Form pembaruan status seleksi (`Menunggu` [Baru Masuk] → `Diproses` [Screening / Wawancara] → `Selesai` [Diterima] / `Ditolak` [Tidak Lolos]) serta `Catatan HR` (`hr_notes`).
2. **Sub-Tab B: Kelola Lowongan Kerja (`Job Postings` CRUD)**:
   - Tabel daftar seluruh lowongan (`OPS-01`, `SEC-02`, `DRV-03`, dst.) beserta jumlah pelamar yang masuk pada masing-masing posisi.
   - Form Tambah & Ubah Lowongan: `Kode Lowongan` (unik, mis. `GDN-04`), `Judul Posisi`, `Tipe Kerja` (`FULL-TIME`, `CONTRACT`, `PART-TIME`), `Lokasi Penempatan`, `Deskripsi & Persyaratan`, `Kuota Kebutuhan`, `Urutan Tampil`, dan toggle status (`OPEN` / `CLOSED` / `DRAFT`).
   - Perubahan status lowongan langsung memperbarui halaman publik `/karir` dan kartu KPI `Lowongan Terbuka` di `/admin`.

### 7.5 Pengaturan Akun & Sistem (`FR-ADM-05` — URL: `/admin/pengaturan`)
1. **Profil Administrator & Keamanan**:
   - Menampilkan dan memperbarui Nama Administrator serta Email sesi aktif.
   - Formulir **Ubah Kata Sandi** (wajib memasukkan kata sandi saat ini, kata sandi baru minimal 8 karakter kombinasi huruf & angka, dan konfirmasi kata sandi baru; mencabut sesi lain setelah penggantian sandi).
2. **Manajemen Tim Admin (Khusus `SUPER_ADMIN`)**:
   - Daftar seluruh akun admin internal, tambah akun admin baru (`OPERATIONAL_ADMIN` atau `HR_ADMIN`), serta aktifkan/nonaktifkan akses akun (`is_active`).
3. **Konfigurasi Operasional & Konten Korporat (Khusus `SUPER_ADMIN`)**:
   - Pengaturan nomor WhatsApp komersial, email penerima notifikasi, telepon kantor, jam operasional, serta pengelolaan daftar **Testimoni / Portofolio Klien** yang tampil pada beranda.

---

## 8. Kebutuhan & Perancangan Database (PostgreSQL)

### 8.1 Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    ADMIN_USERS ||--o{ ADMIN_SESSIONS : "has"
    ADMIN_USERS ||--o{ SERVICE_REQUESTS : "handles"
    ADMIN_USERS ||--o{ ACTIVE_CONTRACTS : "manages"
    ADMIN_USERS ||--o{ JOB_POSTINGS : "creates"
    ADMIN_USERS ||--o{ JOB_APPLICATIONS : "reviews"
    ADMIN_USERS ||--o{ AUDIT_ACTIVITY_LOGS : "performs"

    SERVICE_CATALOG ||--o{ SERVICE_REQUESTS : "categorizes"
    SERVICE_REQUESTS ||--o{ SERVICE_REQUEST_FLOORS : "contains"
    SERVICE_REQUEST_FLOORS ||--o{ SERVICE_REQUEST_ROOMS : "groups"
    SERVICE_REQUESTS ||--o{ SERVICE_REQUEST_ROOMS : "includes"
    SERVICE_REQUESTS ||--o| ACTIVE_CONTRACTS : "converts_to"
    SERVICE_REQUESTS ||--o{ FILE_ATTACHMENTS : "has_photos"
    SERVICE_REQUEST_ROOMS ||--o{ FILE_ATTACHMENTS : "has_room_photo"
    SERVICE_REQUESTS ||--o{ AUDIT_ACTIVITY_LOGS : "tracks"

    JOB_POSTINGS ||--o{ JOB_APPLICATIONS : "receives"
    JOB_APPLICATIONS ||--o{ FILE_ATTACHMENTS : "has_cv"
    JOB_APPLICATIONS ||--o{ AUDIT_ACTIVITY_LOGS : "tracks"

    ADMIN_USERS {
        uuid id PK
        varchar name
        varchar email UK
        text password_hash
        admin_role role
        boolean is_active
        timestamptz last_login_at
        timestamptz created_at
        timestamptz updated_at
    }

    ADMIN_SESSIONS {
        uuid id PK
        uuid admin_user_id FK
        char token_hash UK
        varchar ip_address
        text user_agent
        timestamptz expires_at
        timestamptz revoked_at
        timestamptz created_at
    }

    SERVICE_CATALOG {
        uuid id PK
        varchar code UK
        varchar slug UK
        service_category category UK
        varchar badge
        varchar title
        text description
        request_type request_type
        jsonb served_sectors
        boolean is_active
        smallint sort_order
    }

    SERVICE_REQUESTS {
        uuid id PK
        varchar request_code UK
        uuid service_catalog_id FK
        service_category service_category
        request_type request_type
        varchar client_name
        varchar pic_name
        varchar client_phone
        varchar client_email
        varchar city_area
        text full_address
        date preferred_date
        smallint duration_months
        smallint worker_count
        smallint floor_count
        smallint room_count
        jsonb specifications
        text client_notes
        request_status status
        text admin_notes
        uuid assigned_admin_id FK
        timestamptz responded_at
        timestamptz created_at
        timestamptz updated_at
    }

    SERVICE_REQUEST_FLOORS {
        uuid id PK
        uuid service_request_id FK
        smallint floor_number
        varchar floor_label
        smallint room_count
    }

    SERVICE_REQUEST_ROOMS {
        uuid id PK
        uuid service_request_id FK
        uuid floor_id FK
        smallint room_order
        varchar room_name
        varchar room_type
        text description
    }

    ACTIVE_CONTRACTS {
        uuid id PK
        varchar contract_number UK
        uuid service_request_id FK
        varchar client_name
        service_category service_category
        date start_date
        date end_date
        smallint duration_months
        smallint deployed_personnel
        numeric monthly_value_idr
        contract_status contract_status
        uuid managed_by_admin_id FK
        timestamptz created_at
        timestamptz updated_at
    }

    JOB_POSTINGS {
        uuid id PK
        varchar job_code UK
        varchar slug UK
        varchar title
        varchar apply_role_label
        employment_type employment_type
        varchar location
        text description
        jsonb requirements
        smallint quota
        job_posting_status status
        smallint sort_order
        uuid created_by_admin_id FK
        timestamptz published_at
        timestamptz created_at
        timestamptz updated_at
    }

    JOB_APPLICATIONS {
        uuid id PK
        varchar application_code UK
        uuid job_posting_id FK
        varchar applied_position_label
        varchar applicant_name
        varchar phone_whatsapp
        varchar email
        date birth_date
        varchar birth_age_raw
        varchar domicile
        request_status status
        text hr_notes
        uuid reviewed_by_admin_id FK
        timestamptz reviewed_at
        timestamptz created_at
        timestamptz updated_at
    }

    FILE_ATTACHMENTS {
        uuid id PK
        attachment_entity_type entity_type
        uuid service_request_id FK
        uuid service_room_id FK
        uuid job_application_id FK
        varchar storage_bucket
        text storage_key UK
        varchar original_filename
        varchar mime_type
        bigint file_size_bytes
        timestamptz created_at
    }

    AUDIT_ACTIVITY_LOGS {
        uuid id PK
        varchar entity_category
        varchar reference_code
        uuid service_request_id FK
        uuid job_application_id FK
        uuid actor_admin_id FK
        varchar action
        request_status old_status
        request_status new_status
        varchar title
        jsonb metadata
        timestamptz created_at
    }
```

### 8.2 Definisi Tipe Enum PostgreSQL

```sql
CREATE TYPE admin_role AS ENUM ('SUPER_ADMIN', 'OPERATIONAL_ADMIN', 'HR_ADMIN');

CREATE TYPE service_category AS ENUM (
  'GC_FULL_BUILDING',   -- 01 / Cakupan Besar (Gedung Penuh)
  'GC_SMALL_SCOPE',     -- 02 / Cakupan Kecil (Lantai Gedung / Ruangan)
  'GC_RESIDENTIAL',     -- 03 / Residensial (Rumah Tinggal)
  'GARDEN_CONTRACT',    -- 04 / Lanskap (Perawatan Taman)
  'OB_CONTRACT',        -- 05 / Alih Daya (Kontrak Office Boy / Girl)
  'SECURITY_CONTRACT',  -- 06 / Keamanan (Kontrak Satpam)
  'DRIVER_CONTRACT'     -- 07 / Transportasi (Kontrak Supir)
);

CREATE TYPE request_type AS ENUM ('CONSULTATION', 'SCHEDULE', 'CONTRACT');

-- Selaras langsung dengan tipe RequestStatus pada lib/admin/types.ts
CREATE TYPE request_status AS ENUM ('MENUNGGU', 'DIPROSES', 'SELESAI', 'DITOLAK');

CREATE TYPE contract_status AS ENUM ('DRAFT', 'ACTIVE', 'EXPIRED', 'TERMINATED');

CREATE TYPE job_posting_status AS ENUM ('OPEN', 'CLOSED', 'DRAFT');

CREATE TYPE employment_type AS ENUM ('FULL_TIME', 'CONTRACT', 'PART_TIME');

CREATE TYPE attachment_entity_type AS ENUM ('SERVICE_REQUEST', 'SERVICE_ROOM', 'JOB_APPLICATION');
```

### 8.3 Spesifikasi Detail Seluruh Tabel (12 Tabel)

#### 1. Tabel `admin_users`
Menyimpan akun pengguna internal dashboard admin.
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `name`: `VARCHAR(120) NOT NULL`
- `email`: `VARCHAR(160) NOT NULL UNIQUE` (disimpan dalam huruf kecil)
- `password_hash`: `TEXT NOT NULL` (hash Argon2id / scrypt)
- `role`: `admin_role NOT NULL DEFAULT 'OPERATIONAL_ADMIN'`
- `is_active`: `BOOLEAN NOT NULL DEFAULT TRUE`
- `last_login_at`: `TIMESTAMPTZ NULL`
- `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`
- `updated_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 2. Tabel `admin_sessions`
Menyimpan sesi aktif admin agar sesi dapat dicabut (*revoke*) kapan saja saat logout atau ganti password.
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `admin_user_id`: `UUID NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE`
- `token_hash`: `CHAR(64) NOT NULL UNIQUE` (SHA-256 dari session token)
- `ip_address`: `VARCHAR(45) NULL`
- `user_agent`: `TEXT NULL`
- `expires_at`: `TIMESTAMPTZ NOT NULL` (default `NOW() + INTERVAL '8 hours'`)
- `revoked_at`: `TIMESTAMPTZ NULL`
- `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 3. Tabel `service_catalog`
Menyimpan master data ke-7 layanan TJBC beserta metadata tampilan dan daftar 24 sektor industri.
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `code`: `VARCHAR(40) NOT NULL UNIQUE` (`'01 / CAKUPAN BESAR'` s.d. `'07 / TRANSPORTASI'`)
- `slug`: `VARCHAR(80) NOT NULL UNIQUE` (`'cakupan-besar'`, `'atur-jadwal'`, `'atur-jadwal-rumah'`, `'kontrak-taman'`, `'kontrak-ob'`, `'kontrak-satpam'`, `'kontrak-supir'`)
- `category`: `service_category NOT NULL UNIQUE`
- `badge`: `VARCHAR(50) NOT NULL`
- `title`: `VARCHAR(150) NOT NULL`
- `description`: `TEXT NOT NULL`
- `request_type`: `request_type NOT NULL`
- `served_sectors`: `JSONB NULL` (array 24 sektor pada layanan 01)
- `is_active`: `BOOLEAN NOT NULL DEFAULT TRUE`
- `sort_order`: `SMALLINT NOT NULL DEFAULT 1`
- `created_at`, `updated_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 4. Tabel `service_requests`
Tabel transaksi utama penampung seluruh pengajuan jadwal pembersihan dan pengajuan kontrak.
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `request_code`: `VARCHAR(24) NOT NULL UNIQUE` (format `SRV-YYYY-NNNN`, mis. `SRV-2026-0001`)
- `service_catalog_id`: `UUID NOT NULL REFERENCES service_catalog(id) ON DELETE RESTRICT`
- `service_category`: `service_category NOT NULL`
- `request_type`: `request_type NOT NULL`
- `client_name`: `VARCHAR(160) NOT NULL`
- `pic_name`: `VARCHAR(120) NOT NULL`
- `client_phone`: `VARCHAR(30) NOT NULL`
- `client_email`: `VARCHAR(160) NULL`
- `city_area`: `VARCHAR(100) NOT NULL`
- `full_address`: `TEXT NOT NULL`
- `preferred_date`: `DATE NULL`
- `duration_months`: `SMALLINT NULL CHECK (duration_months IN (6, 12, 24, 36))`
- `worker_count`: `SMALLINT NULL CHECK (worker_count BETWEEN 1 AND 100)`
- `floor_count`: `SMALLINT NULL CHECK (floor_count BETWEEN 1 AND 50)`
- `room_count`: `SMALLINT NULL CHECK (room_count BETWEEN 1 AND 400)`
- `specifications`: `JSONB NOT NULL DEFAULT '{}'::jsonb` (detail parameter khusus per kategori layanan, lihat Sub-bab 8.4)
- `client_notes`: `TEXT NULL`
- `status`: `request_status NOT NULL DEFAULT 'MENUNGGU'`
- `admin_notes`: `TEXT NULL`
- `assigned_admin_id`: `UUID NULL REFERENCES admin_users(id) ON DELETE SET NULL`
- `responded_at`: `TIMESTAMPTZ NULL`
- `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`
- `updated_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 5. Tabel `service_request_floors`
Menyimpan rincian per lantai untuk layanan General Cleaning Cakupan Kecil (mode `lantai`) dan General Cleaning Rumah (mode `seluruh`).
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `service_request_id`: `UUID NOT NULL REFERENCES service_requests(id) ON DELETE CASCADE`
- `floor_number`: `SMALLINT NOT NULL CHECK (floor_number BETWEEN 1 AND 50)`
- `floor_label`: `VARCHAR(60) NOT NULL` (mis. `'LANTAI 01'`)
- `room_count`: `SMALLINT NOT NULL CHECK (room_count BETWEEN 1 AND 30)`
- `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`
- `UNIQUE (service_request_id, floor_number)`

#### 6. Tabel `service_request_rooms`
Menyimpan rincian setiap ruangan baik yang terikat pada lantai (`floor_id` terisi) maupun ruangan berdiri sendiri (mode `ruangan` pada GC Cakupan Kecil, mode `ruangan` pada GC Rumah, serta slot ruangan pada Kontrak OB).
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `service_request_id`: `UUID NOT NULL REFERENCES service_requests(id) ON DELETE CASCADE`
- `floor_id`: `UUID NULL REFERENCES service_request_floors(id) ON DELETE CASCADE`
- `room_order`: `SMALLINT NOT NULL CHECK (room_order >= 1)`
- `room_name`: `VARCHAR(120) NOT NULL`
- `room_type`: `VARCHAR(60) NULL` (`'Gudang'`, `'Kamar'`, `'Dapur'`, `'Kamar Mandi'`, dll.)
- `description`: `TEXT NULL`
- `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 7. Tabel `active_contracts`
Menyimpan kontrak layanan korporat yang telah disepakati dan sedang berjalan (menjadi sumber data kartu metrik `02 / KONTRAK — Kontrak Aktif`).
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `contract_number`: `VARCHAR(32) NOT NULL UNIQUE` (format `KTR-YYYY-NNNN`)
- `service_request_id`: `UUID NOT NULL UNIQUE REFERENCES service_requests(id) ON DELETE RESTRICT`
- `client_name`: `VARCHAR(160) NOT NULL`
- `service_category`: `service_category NOT NULL`
- `start_date`: `DATE NOT NULL`
- `end_date`: `DATE NOT NULL CHECK (end_date > start_date)`
- `duration_months`: `SMALLINT NOT NULL`
- `deployed_personnel`: `SMALLINT NOT NULL DEFAULT 1`
- `monthly_value_idr`: `NUMERIC(15, 2) NULL`
- `contract_status`: `contract_status NOT NULL DEFAULT 'ACTIVE'`
- `managed_by_admin_id`: `UUID NULL REFERENCES admin_users(id) ON DELETE SET NULL`
- `created_at`, `updated_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 8. Tabel `job_postings`
Menyimpan daftar lowongan kerja pada halaman `/karir` dan dikelola melalui `/admin/karir`.
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `job_code`: `VARCHAR(20) NOT NULL UNIQUE` (mis. `'OPS-01'`, `'SEC-02'`, `'DRV-03'`)
- `slug`: `VARCHAR(100) NOT NULL UNIQUE`
- `title`: `VARCHAR(150) NOT NULL`
- `apply_role_label`: `VARCHAR(180) NOT NULL` (mis. `'Petugas Kebersihan Profesional (OPS-01)'`)
- `employment_type`: `employment_type NOT NULL DEFAULT 'FULL_TIME'`
- `location`: `VARCHAR(120) NOT NULL`
- `description`: `TEXT NOT NULL`
- `requirements`: `JSONB NULL`
- `quota`: `SMALLINT NULL`
- `status`: `job_posting_status NOT NULL DEFAULT 'OPEN'`
- `sort_order`: `SMALLINT NOT NULL DEFAULT 0`
- `published_at`: `TIMESTAMPTZ NULL`
- `created_by_admin_id`: `UUID NULL REFERENCES admin_users(id) ON DELETE SET NULL`
- `created_at`, `updated_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 9. Tabel `job_applications`
Menyimpan seluruh data pelamar kerja dari formulir `/karir/lamar`.
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `application_code`: `VARCHAR(24) NOT NULL UNIQUE` (format `APL-YYYY-NNNN`)
- `job_posting_id`: `UUID NULL REFERENCES job_postings(id) ON DELETE SET NULL`
- `applied_position_label`: `VARCHAR(180) NOT NULL`
- `applicant_name`: `VARCHAR(150) NOT NULL`
- `phone_whatsapp`: `VARCHAR(30) NOT NULL`
- `email`: `VARCHAR(160) NOT NULL`
- `birth_date`: `DATE NULL`
- `birth_age_raw`: `VARCHAR(100) NOT NULL`
- `domicile`: `VARCHAR(120) NOT NULL`
- `status`: `request_status NOT NULL DEFAULT 'MENUNGGU'`
- `hr_notes`: `TEXT NULL`
- `reviewed_by_admin_id`: `UUID NULL REFERENCES admin_users(id) ON DELETE SET NULL`
- `reviewed_at`: `TIMESTAMPTZ NULL`
- `created_at`, `updated_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 10. Tabel `file_attachments`
Tabel terpusat metadata objek berkas untuk foto ruangan, multi-foto taman, dan dokumen CV pelamar.
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `entity_type`: `attachment_entity_type NOT NULL`
- `service_request_id`: `UUID NULL REFERENCES service_requests(id) ON DELETE CASCADE`
- `service_room_id`: `UUID NULL REFERENCES service_request_rooms(id) ON DELETE CASCADE`
- `job_application_id`: `UUID NULL REFERENCES job_applications(id) ON DELETE CASCADE`
- `storage_bucket`: `VARCHAR(64) NOT NULL` (`'service-photos'` atau `'applicant-cvs'`)
- `storage_key`: `TEXT NOT NULL UNIQUE`
- `original_filename`: `VARCHAR(255) NOT NULL`
- `mime_type`: `VARCHAR(100) NOT NULL`
- `file_size_bytes`: `BIGINT NOT NULL CHECK (file_size_bytes > 0)`
- `checksum_sha256`: `CHAR(64) NULL`
- `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`
- *Constraint*: Tepat satu target relasi wajib terisi sesuai `entity_type`.

#### 11. Tabel `audit_activity_logs`
Menyimpan riwayat pengajuan baru dan setiap perubahan status untuk kebutuhan audit trail sekaligus sumber komponen `RecentActivity` pada `/admin`.
- `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
- `entity_category`: `VARCHAR(20) NOT NULL` (`'LAYANAN'`, `'KARIR'`, `'KONTRAK'`, `'SISTEM'`)
- `reference_code`: `VARCHAR(32) NOT NULL`
- `service_request_id`: `UUID NULL REFERENCES service_requests(id) ON DELETE CASCADE`
- `job_application_id`: `UUID NULL REFERENCES job_applications(id) ON DELETE CASCADE`
- `actor_admin_id`: `UUID NULL REFERENCES admin_users(id) ON DELETE SET NULL` (`NULL` jika aksi dilakukan oleh publik)
- `action`: `VARCHAR(60) NOT NULL` (`'CREATED'`, `'STATUS_CHANGED'`, `'CONTRACT_ACTIVATED'`, `'NOTE_UPDATED'`)
- `old_status`: `request_status NULL`
- `new_status`: `request_status NULL`
- `title`: `VARCHAR(255) NOT NULL`
- `metadata`: `JSONB NULL`
- `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

#### 12. Tabel `company_settings` & `client_testimonials`
- **`company_settings`**:
  - `key`: `VARCHAR(80) PRIMARY KEY` (mis. `'whatsapp_commercial'`, `'corporate_email'`, `'office_phone'`, `'hq_address'`, `'operating_hours'`)
  - `value`: `JSONB NOT NULL`
  - `updated_by_admin_id`: `UUID NULL REFERENCES admin_users(id)`
  - `updated_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`
- **`client_testimonials`**:
  - `id`: `UUID PRIMARY KEY DEFAULT gen_random_uuid()`
  - `quote`: `TEXT NOT NULL`
  - `author_name`: `VARCHAR(120) NOT NULL`
  - `author_role`: `VARCHAR(120) NOT NULL`
  - `company_name`: `VARCHAR(160) NOT NULL`
  - `is_published`: `BOOLEAN NOT NULL DEFAULT TRUE`
  - `sort_order`: `SMALLINT NOT NULL DEFAULT 0`
  - `created_at`: `TIMESTAMPTZ NOT NULL DEFAULT NOW()`

### 8.4 Kontrak Skema JSONB `service_requests.specifications`
Kolom `specifications` divalidasi secara ketat menggunakan *discriminated union* Zod berdasarkan `service_category`:

```json
// 1. GC_SMALL_SCOPE (/layanan/atur-jadwal)
{
  "cleaningScope": "lantai" // "lantai" | "ruangan"
}

// 2. GC_RESIDENTIAL (/layanan/atur-jadwal-rumah)
{
  "residentialScope": "seluruh" // "seluruh" | "ruangan"
}

// 3. GARDEN_CONTRACT (/layanan/kontrak-taman)
{
  "gardenAreaM2": 250
}

// 4. OB_CONTRACT (/layanan/kontrak-ob)
{
  "includePantrySupport": true
}

// 5. SECURITY_CONTRACT (/layanan/kontrak-satpam)
{
  "propertyType": "Gedung Perkantoran",
  "guardPostCount": 2,
  "shiftPattern": "3 Shift (8 Jam / 24 Jam)",
  "certificationLevel": "Gada Pratama + KTA Aktif"
}

// 6. DRIVER_CONTRACT (/layanan/kontrak-supir)
{
  "driverCategory": "Supir Eksekutif / Direksi",
  "requiredSim": "SIM A",
  "transmissionType": "Matic & Manual",
  "operationalRouteHours": "Rute Jabodetabek, Senin-Jumat 07:30-17:30 WIB"
}
```

### 8.5 Strategi Indexing & Generator Kode Referensi
1. **Indexes Wajib**:
   - `idx_service_requests_status_created` pada `service_requests (status, created_at DESC)` untuk filter tabel admin & perhitungan KPI `Menunggu`.
   - `idx_service_requests_category` pada `service_requests (service_category, created_at DESC)`.
   - `idx_job_applications_status_created` pada `job_applications (status, created_at DESC)`.
   - `idx_job_applications_posting` pada `job_applications (job_posting_id)`.
   - `idx_active_contracts_status_end` pada `active_contracts (contract_status, end_date)` untuk pemantauan kontrak aktif dan jatuh tempo.
   - `idx_audit_logs_created` pada `audit_activity_logs (created_at DESC)` untuk feed `RecentActivity` cepat.
   - `idx_admin_sessions_token` pada `admin_sessions (token_hash) WHERE revoked_at IS NULL`.
2. **Generator Kode Referensi Atomik (`daily/yearly counter table`)**:
   - Tabel ringan `code_sequences (prefix VARCHAR(10), year SMALLINT, last_value INTEGER, PRIMARY KEY (prefix, year))` menggunakan operasi atomik `INSERT ... ON CONFLICT (prefix, year) DO UPDATE SET last_value = code_sequences.last_value + 1 RETURNING last_value` sehingga kode `SRV-2026-0001`, `APL-2026-0001`, dan `KTR-2026-0001` bebas *race condition*.

---

## 9. Kebutuhan & Spesifikasi Backend, API, dan Object Storage

### 9.1 Struktur Direktori Backend (`app/api/*` & `lib/server/*`)
```text
app/api/
├── auth/
│   ├── login/route.ts                     # POST: Login admin & set session cookie
│   ├── logout/route.ts                    # POST: Cabut sesi & hapus cookie
│   └── me/route.ts                        # GET: Cek profil sesi admin aktif
├── public/
│   ├── uploads/presign/route.ts           # POST: Buat Presigned PUT URL untuk foto/CV
│   ├── layanan/route.ts                   # POST: Submit form layanan (02–07)
│   └── karir/
│       ├── route.ts                       # GET: Daftar lowongan OPEN | POST: Submit lamaran
│       └── [jobCode]/route.ts             # GET: Detail satu lowongan kerja
└── admin/
    ├── dashboard/route.ts                 # GET: KPI StatCards & RecentActivity
    ├── layanan/
    │   ├── route.ts                       # GET: List paginasi/filter/search pengajuan layanan
    │   ├── export/route.ts                # GET: Unduh CSV pengajuan layanan
    │   └── [id]/
    │       ├── route.ts                   # GET: Detail lengkap + signed URL foto | PATCH: Update status/catatan
    │       └── kontrak/route.ts           # POST: Konversi pengajuan ke Kontrak Aktif
    ├── kontrak/
    │   ├── route.ts                       # GET: Daftar kontrak aktif
    │   └── [id]/route.ts                  # PATCH: Perbarui status/masa berlaku kontrak
    ├── karir/
    │   ├── pelamar/
    │   │   ├── route.ts                   # GET: List paginasi/filter/search pelamar
    │   │   └── [id]/route.ts              # GET: Detail pelamar + signed URL CV | PATCH: Update status/catatan HR
    │   └── lowongan/
    │       ├── route.ts                   # GET: Semua lowongan | POST: Buat lowongan baru
    │       └── [id]/route.ts              # PATCH: Edit/buka-tutup lowongan | DELETE: Arsipkan lowongan
    └── pengaturan/
        ├── profil/route.ts                # PATCH: Ubah nama/email & ganti password
        ├── users/route.ts                 # GET / POST / PATCH: Kelola akun admin (Super Admin)
        └── sistem/route.ts                # GET / PATCH: Kontak perusahaan & testimoni
```

### 9.2 Rincian Kontrak Endpoint API Utama

#### A. Autentikasi (`/api/auth/*`)
| Method & Path | Auth | Request Body | Response Sukses | Aturan & Error |
| :--- | :--- | :--- | :--- | :--- |
| `POST /api/auth/login` | Publik (Rate Limited: 5 percobaan / 15 menit / IP) | `{ "email": "admin@tjbc.co.id", "password": "..." }` | `200 OK` + Set-Cookie `tjbc_admin_session` (`HttpOnly`, `Secure`, `SameSite=Lax`, `Max-Age=28800`) + `{ "user": { "id", "name", "email", "role" } }` | `401` kredensial salah/nonaktif; `429` terlalu banyak percobaan. |
| `POST /api/auth/logout` | Sesi Admin | *(kosong)* | `200 OK` `{ "ok": true }` + hapus cookie + update `revoked_at`. | Idempoten. |
| `GET /api/auth/me` | Sesi Admin | — | `200 OK` `{ "user": { "id", "name", "email", "role" } }` | `401` jika sesi kedaluwarsa/dicabut. |

#### B. Unggah Berkas & Endpoint Publik (`/api/public/*`)

1. **`POST /api/public/uploads/presign`** (Rate Limited: 20 req / 10 menit / IP)
   - *Tujuan*: Mengunggah foto ruangan/taman dan dokumen CV langsung ke Object Storage agar server Next.js tidak terbebani *payload* biner besar.
   - *Request*:
     ```json
     {
       "purpose": "JOB_CV",
       "filename": "CV_Budi_Santoso.pdf",
       "mimeType": "application/pdf",
       "fileSizeBytes": 1450200
     }
     ```
   - *Validasi Server*:
     - Jika `purpose = "JOB_CV"`: MIME wajib termasuk `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`, `image/jpeg`; ukuran $\le 10\text{ MB}$ (`10485760` byte).
     - Jika `purpose = "SERVICE_PHOTO"`: MIME wajib termasuk `image/jpeg`, `image/png`, `image/webp`; ukuran $\le 5\text{ MB}$ (`5242880` byte) per foto, maksimal 30 foto per pengajuan.
   - *Response (`200 OK`)*: `{ "uploadUrl": "https://...", "storageBucket": "applicant-cvs", "storageKey": "2026/12/uuid-cv.pdf", "expiresIn": 600 }`.

2. **`POST /api/public/layanan`** (Rate Limited: 10 pengajuan / jam / IP)
   - *Request Contoh (General Cleaning Cakupan Kecil — Mode Lantai)*:
     ```json
     {
       "serviceCategory": "GC_SMALL_SCOPE",
       "clientName": "PT Menara Harmoni",
       "picName": "Rizky Pratama",
       "clientPhone": "081298765432",
       "clientEmail": "ga@menaraharmoni.co.id",
       "cityArea": "Jakarta Pusat",
       "fullAddress": "Jl. Suryopranoto No. 2, Gambir, Jakarta Pusat",
       "preferredDate": "2026-12-22",
       "specifications": { "cleaningScope": "lantai" },
       "floors": [
         {
           "floorNumber": 1,
           "rooms": [
             {
               "roomName": "Ruang Rapat Utama",
               "description": "Lantai karpet, 1 meja kaca, 12 kursi",
               "photoAttachment": {
                 "storageKey": "2026/12/uuid-room1.jpg",
                 "originalFilename": "rapat.jpg",
                 "mimeType": "image/jpeg",
                 "fileSizeBytes": 842100
               }
             }
           ]
         }
       ]
     }
     ```
   - *Proses Transaksional Backend*:
     1. Validasi seluruh field dengan skema Zod sesuai `serviceCategory`.
     2. Buka transaksi DB (`BEGIN`): generate `request_code` (`SRV-2026-NNNN`), simpan `service_requests`, simpan `service_request_floors` & `service_request_rooms` (jika ada), simpan `file_attachments` (jika ada), dan tulis entri `audit_activity_logs` (`COMMIT`).
     3. Kirim notifikasi asinkron ke email internal operasional TJBC.
   - *Response (`201 Created`)*:
     ```json
     {
       "message": "Pengajuan layanan berhasil diterima.",
       "requestCode": "SRV-2026-0014",
       "status": "Menunggu",
       "createdAt": "2026-12-15T04:30:00.000Z"
     }
     ```

3. **`GET /api/public/karir` & `POST /api/public/karir`**
   - `GET`: Mengembalikan daftar lowongan berstatus `OPEN` terurut `sort_order ASC` untuk halaman `/karir`.
   - `POST`: Menerima biodata pelamar + objek `cvAttachment` hasil presign upload, menyimpan ke `job_applications` + `file_attachments` + `audit_activity_logs`, dan mengembalikan `201 Created` beserta `applicationCode: "APL-2026-0020"`.

#### C. Endpoint Dashboard & Modul Admin (`/api/admin/*`)
Seluruh endpoint di bawah ini wajib melewati middleware verifikasi sesi (`getAdminSession()`) dan pengecekan role RBAC:

| Method & Path | Role Minimum | Fungsi Utama & Query/Body |
| :--- | :--- | :--- |
| `GET /api/admin/dashboard` | Semua Admin | Mengembalikan agregat 4 `StatCard` (`pendingServiceCount`, `totalServiceCount`, `activeContractCount`, `unreviewedApplicantCount`, `totalApplicantCount`, `openJobCount`, `openJobCodes`) + 10 item `recentActivities`. |
| `GET /api/admin/layanan` | Semua Admin | Query: `?page=1&limit=20&status=MENUNGGU&category=SECURITY_CONTRACT&q=graha`. Mengembalikan `{ items, pagination, countsByStatus }`. |
| `GET /api/admin/layanan/[id]` | Semua Admin | Mengembalikan detail lengkap pengajuan, struktur lantai/ruangan, riwayat status, dan *Presigned GET URL* (TTL 15 menit) untuk seluruh foto ruangan/taman. |
| `PATCH /api/admin/layanan/[id]` | `OPERATIONAL_ADMIN` / `SUPER_ADMIN` | Body: `{ "status": "DIPROSES", "adminNotes": "Tim survei dijadwalkan Kamis 10:00 WIB" }`. Memperbarui status, `responded_at`, dan mencatat `audit_activity_logs`. |
| `POST /api/admin/layanan/[id]/kontrak` | `OPERATIONAL_ADMIN` / `SUPER_ADMIN` | Body: `{ "startDate": "2027-01-01", "endDate": "2027-12-31", "deployedPersonnel": 4, "monthlyValueIdr": 22000000 }`. Membuat entri `active_contracts` (`KTR-YYYY-NNNN`). |
| `GET /api/admin/karir/pelamar` | Semua Admin | Query: `?page=1&limit=20&status=MENUNGGU&jobCode=OPS-01&q=budi`. Mengembalikan daftar pelamar terpaginasi. |
| `GET /api/admin/karir/pelamar/[id]` | Semua Admin | Detail biodata pelamar + *Presigned GET URL* (TTL 15 menit) dokumen CV + riwayat review. |
| `PATCH /api/admin/karir/pelamar/[id]` | `HR_ADMIN` / `SUPER_ADMIN` | Body: `{ "status": "DIPROSES", "hrNotes": "Lolos seleksi berkas, lanjut interview Selasa" }`. |
| `GET / POST /api/admin/karir/lowongan` | `HR_ADMIN` / `SUPER_ADMIN` (`GET`: Semua Admin) | Membaca seluruh lowongan (termasuk `CLOSED`/`DRAFT`) beserta jumlah pelamar per posisi, atau membuat lowongan baru + revalidate cache `/karir` (`revalidatePath('/karir')`). |
| `PATCH / DELETE /api/admin/karir/lowongan/[id]` | `HR_ADMIN` / `SUPER_ADMIN` | Memperbarui detail/status lowongan atau mengarsipkan lowongan + `revalidatePath('/karir')`. |
| `PATCH /api/admin/pengaturan/profil` | Semua Admin | Memperbarui nama/email sendiri atau mengganti kata sandi (wajib verifikasi `currentPassword`). |
| `GET / POST / PATCH /api/admin/pengaturan/users` | `SUPER_ADMIN` | Daftar akun admin, tambah admin baru, reset password sementara, atau nonaktifkan akun admin. |

### 9.3 Kebijakan Keamanan Object Storage
- **Dua Private Bucket Terpisah**:
  1. `tjbc-service-photos`: Menyimpan foto kondisi ruangan kantor, rumah klien, dan area taman.
  2. `tjbc-applicant-cvs`: Menyimpan dokumen pribadi CV pelamar kerja (data pribadi/PII).
- **Akses Publik Ditutup (`Block Public Access = ON`)**: Tidak ada berkas unggahan pengguna yang memiliki URL publik permanen. Seluruh pembacaan berkas oleh admin dilakukan melalui *Presigned GET URL* berumur pendek (15 menit) yang hanya diterbitkan setelah sesi admin terverifikasi.
- **Penamaan Key Aman**: Nama file asli pengguna (`original_filename`) hanya disimpan di kolom database, sedangkan `storage_key` menggunakan UUID acak (`YYYY/MM/<uuid>.<ext>`) untuk mencegah *path traversal* dan benturan nama file.

---

## 10. Alur Kerja Sistem (Sequence & State Workflows)

### 10.1 Alur Siklus Status Pengajuan Layanan & Lamaran Kerja

```mermaid
stateDiagram-v2
    [*] --> Menunggu : User Submit Form Publik
    Menunggu --> Diproses : Admin Tinjau / Hubungi via WhatsApp
    Menunggu --> Ditolak : Data Tidak Valid / Di Luar Cakupan
    Diproses --> Selesai : Jadwal Terlaksana / Kontrak Disepakati / Kandidat Diterima
    Diproses --> Ditolak : Batal Survei / Kandidat Tidak Lolos Seleksi
    Selesai --> KontrakAktif : Khusus Layanan Kontrak (04-07) Diaktifkan
```

### 10.2 Sequence Diagram: Pengajuan Layanan dengan Foto & Tindak Lanjut Admin

```mermaid
sequenceDiagram
    actor Klien as Klien (Publik)
    participant UI as Next.js Form (/layanan/*)
    participant API as Next.js API (/api/*)
    participant S3 as Private Object Storage
    participant DB as PostgreSQL

    Klien->>UI: Isi data pemohon, rincian lantai/ruangan & pilih foto
    UI->>API: POST /api/public/uploads/presign (metadata foto)
    API-->>UI: Presigned PUT URL + storageKey
    UI->>S3: PUT file foto langsung ke Object Storage
    S3-->>UI: 200 OK
    UI->>API: POST /api/public/layanan (payload JSON + storageKey)
    API->>DB: Transaksi: Insert service_requests, floors, rooms, attachments, audit_log
    DB-->>API: request_code (SRV-2026-0014)
    API-->>UI: 201 Created (SRV-2026-0014)
    UI-->>Klien: Tampilkan layar sukses & kode referensi

    actor Admin as Operational Admin
    participant ADM as Dashboard Admin (/admin/layanan)
    Admin->>ADM: Buka daftar & klik detail SRV-2026-0014
    ADM->>API: GET /api/admin/layanan/[id]
    API->>DB: Query detail + attachments
    API->>S3: Generate Presigned GET URL (15 menit)
    API-->>ADM: Data lengkap + URL foto sementara
    Admin->>ADM: Ubah status ke "Diproses" & klik tombol WhatsApp Klien
    ADM->>API: PATCH /api/admin/layanan/[id]
    API->>DB: Update status + catat audit_activity_logs
```

---

## 11. Kebutuhan Non-Fungsional (Keamanan, Performa, SEO, Aksesibilitas)

### 11.1 Keamanan & Perlindungan Data (UU PDP)
1. **Validasi Berlapis**: Seluruh batas angka pada UI (mis. lantai maks. 20/50, ruangan maks. 20/30, personel maks. 100, ukuran CV maks. 10 MB) wajib ditegakkan kembali di sisi server menggunakan Zod.
2. **Keamanan Autentikasi**:
   - Cookie sesi wajib memakai atribut `HttpOnly; Secure; SameSite=Lax; Path=/`.
   - Kata sandi tidak pernah disimpan dalam teks polos atau log aplikasi.
   - Proteksi *Rate Limiting* berbasis IP pada `/api/auth/login`, `/api/public/layanan`, `/api/public/karir`, dan `/api/public/uploads/presign` (serta opsi perlindungan *honeypot field* tersembunyi pada form publik tanpa melanggar desain UI).
3. **Perlindungan Data Pribadi (PII)**: Dokumen CV pelamar, nomor WhatsApp, tanggal lahir, dan foto bagian dalam rumah/kantor klien hanya dapat diakses oleh admin terautentikasi dan memiliki kebijakan retensi berkala (mis. pembersihan otomatis CV lamaran yang ditolak setelah 12 bulan).

### 11.2 Performa, SEO, & Aksesibilitas
1. **SEO & Metadata**:
   - Halaman publik (`/`, `/layanan`, `/karir`, dan tiap halaman form) memiliki metadata `title`, `description`, OpenGraph, dan `sitemap.xml` terstruktur berbahasa Indonesia (`<html lang="id">`).
   - Seluruh halaman `/admin/*` dan `/admin/login` wajib menyertakan `robots: { index: false, follow: false }` (sudah diterapkan pada `app/(admin)/admin/layout.tsx`).
2. **Aksesibilitas (WCAG 2.1 AA)**:
   - Menghormati preferensi `prefers-reduced-motion` pada seluruh animasi GSAP (sudah diterapkan melalui `gsap.matchMedia()`).
   - Kontras warna Light & Dark Mode terjaga sesuai token `app/globals.css`, seluruh kontrol ikon memiliki `aria-label`, dan pesan kesalahan menggunakan `role="alert"`.

---

## 12. Roadmap Implementasi Bertahap

| Fase | Fokus Utama | Deliverables Teknis |
| :--- | :--- | :--- |
| **Fase 1: Fondasi Database, Auth Produksi, & Storage** | Menyiapkan infrastruktur backend & menutup celah autentikasi prototipe | 1. Setup PostgreSQL + skema migrasi 12 tabel & *seed* data awal (7 layanan, 3 lowongan `OPS-01`/`SEC-02`/`DRV-03`, 4 testimoni, akun Super Admin awal).<br>2. Konfigurasi Object Storage (`service-photos` & `applicant-cvs`) + endpoint presign.<br>3. Upgrade `lib/auth.ts`, `proxy.ts`, `app/(admin)/admin/layout.tsx` (`requireAdminSession()`), dan tambahkan tombol **Logout** pada `AdminHeader`/`AdminSidebar`. |
| **Fase 2: Integrasi Form Publik End-to-End** | Menghubungkan seluruh interaksi user ke database | 1. Tambahkan blok input **Identitas Pemohon & Jadwal/Lokasi** pada ke-6 komponen form layanan (`components/sections/layanan/*`) sesuai token desain `globals.css`.<br>2. Hubungkan ke-6 form layanan ke `POST /api/public/layanan` + unggah foto ruangan/taman.<br>3. Hubungkan halaman `/karir` ke database secara dinamis dan form `LamarPosisi.tsx` ke `POST /api/public/karir` + unggah CV. |
| **Fase 3: Operasional Penuh Dashboard Admin** | Mengganti data statis admin dengan CRUD nyata | 1. Hubungkan `/admin` (`StatCard` & `RecentActivity`) ke `GET /api/admin/dashboard`.<br>2. Bangun filter status, pencarian, Drawer/Halaman Detail Pengajuan Layanan (beserta pratinjau foto & tombol WhatsApp tindak lanjut), perubahan status, dan konversi **Kontrak Aktif** di `/admin/layanan`.<br>3. Bangun review pelamar, unduh CV privat, tombol undangan interview WhatsApp, serta **CRUD Lowongan Kerja** di `/admin/karir`. |
| **Fase 4: Pengaturan Lanjutan, Notifikasi & Ekspor** | Otomasi operasional & kesiapan rilis produksi | 1. Lengkapi `/admin/pengaturan` (ganti password, manajemen multi-admin untuk Super Admin, konfigurasi nomor WhatsApp/kontak & testimoni).<br>2. Aktifkan notifikasi email otomatis saat pengajuan/lamaran baru masuk, fitur ekspor CSV laporan bulanan, *rate limiting*, dan pengujian end-to-end produksi. |
