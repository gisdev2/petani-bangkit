# Petani Bangkit - Sistem Visualisasi Spasial Dampak Banjir

Aplikasi full-stack untuk visualisasi spasial dampak banjir dan longsor pada petani kopi dan kakao di Aceh.

## Persyaratan Sistem

- **Node.js** (versi 18 atau lebih baru)
- **PostgreSQL** (versi 12 atau lebih baru)
- **npm** atau **yarn**

## Langkah Instalasi

### 1. Clone Repository

```bash
git clone <repository-url>
cd petani-bangkit
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database PostgreSQL

#### Windows:
1. Download dan install PostgreSQL dari [postgresql.org](https://www.postgresql.org/download/windows/)
2. Atau gunakan PostgreSQL portable

#### Linux/Mac:
```bash
# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# Mac (dengan Homebrew)
brew install postgresql
```

### 4. Buat Database

1. Buka PostgreSQL (psql atau pgAdmin)
2. Buat database baru:

```sql
CREATE DATABASE petani_bangkit;
```

Atau melalui command line:
```bash
# Windows (jika PostgreSQL ada di PATH)
psql -U postgres -c "CREATE DATABASE petani_bangkit;"

# Linux/Mac
sudo -u postgres createdb petani_bangkit
```

### 5. Konfigurasi Environment Variables

Buat file `.env` di root direktori project:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/petani_bangkit

# Server Configuration
PORT=5000
NODE_ENV=development
```

**Catatan:**
- Ganti `username` dan `password` dengan kredensial PostgreSQL Anda
- Jika menggunakan default PostgreSQL, biasanya:
  - Username: `postgres`
  - Password: (password yang Anda set saat instalasi)
  - Port: `5432`

### 6. Setup Database Schema

Jalankan migrasi database untuk membuat tabel:

```bash
npm run db:push
```

### 7. Menjalankan Aplikasi

#### Development Mode

Jalankan server dan client secara bersamaan:

```bash
# Terminal 1: Jalankan server backend
npm run dev

# Terminal 2: Jalankan client frontend (jika diperlukan secara terpisah)
npm run dev:client
```

Atau jika ingin menjalankan keduanya dalam satu terminal, gunakan:

```bash
npm run dev
```

Server akan berjalan di: `http://localhost:5000`

#### Production Mode

1. Build aplikasi:
```bash
npm run build
```

2. Jalankan production server:
```bash
npm start
```

## Struktur Project

```
petani-bangkit/
├── client/          # Frontend React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   └── lib/         # Utilities
│   └── public/          # Static assets
├── server/          # Backend Express server
│   ├── index.ts     # Server entry point
│   ├── routes.ts    # API routes
│   └── storage.ts   # Database operations
├── shared/          # Shared types and schemas
│   └── schema.ts    # Database schema
└── attached_assets/ # Project assets and documentation
```

## Scripts yang Tersedia

- `npm run dev` - Menjalankan server development
- `npm run dev:client` - Menjalankan client development (port 5000)
- `npm run build` - Build aplikasi untuk production
- `npm start` - Menjalankan production server
- `npm run db:push` - Push schema ke database
- `npm run check` - Type checking dengan TypeScript

## Troubleshooting

### Error: DATABASE_URL tidak ditemukan
- Pastikan file `.env` sudah dibuat di root project
- Pastikan `DATABASE_URL` sudah diisi dengan benar

### Error: Connection refused (PostgreSQL)
- Pastikan PostgreSQL service sudah berjalan
- Cek apakah port 5432 sudah benar
- Verifikasi username dan password di `DATABASE_URL`

### Error: Port 5000 sudah digunakan
- Ubah `PORT` di file `.env` ke port lain (contoh: 5001)
- Atau hentikan aplikasi yang menggunakan port 5000

### Error saat npm install
- Pastikan Node.js versi 18+ sudah terinstall
- Coba hapus `node_modules` dan `package-lock.json`, lalu install ulang:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

## Teknologi yang Digunakan

- **Frontend:** React 19, TypeScript, Vite, TailwindCSS, Leaflet
- **Backend:** Express.js, TypeScript
- **Database:** PostgreSQL dengan Drizzle ORM
- **Maps:** React Leaflet untuk visualisasi peta

## Kontribusi

Silakan buat issue atau pull request jika menemukan bug atau ingin menambahkan fitur.

## Lisensi

MIT

