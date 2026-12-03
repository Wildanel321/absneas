# Test Report — Smart Attendance (PWA + Capacitor Android)

**Tanggal Uji:** 2026-12-03  
**Package ID:** `absen.kantor.tugaspti`  
**Target Produksi:** `https://absen.poliwangi.online`

## 1. Automated Backend, Security & UI Suite (`wsl php tests/run.php`)
- **Total Pengujian:** `94`
- **Lulus:** `94`
- **Gagal:** `0`

Cakupan pengujian yang dijalankan dan lulus:
1. **Fondasi & Autentikasi:** Migrasi SQLite (`001_initial_schema.sql`, `002_schedule_and_selfie.sql`), mode WAL, `foreign_keys ON`, hashing password (`password_hash`), CSRF valid/palsu, rate limiting login (blokir HTTP 429 pada percobaan ke-6), dan penolakan akun nonaktif (HTTP 403).
2. **QR Dinamis, GPS Geofencing & Absensi:** Perhitungan jarak Haversine, penolakan GPS di luar radius dan akurasi rendah (`>150m`), jadwal kerja Senin–Jumat (`14:00`) dan Sabtu (`12:00`), toleransi check-in `07:45–08:05`, penyimpanan foto selfie, pencegahan replay attack & double check-in/check-out (`409`), penolakan token kedaluwarsa/palsu, serta penolakan check-out tanpa check-in.
3. **Izin/Sakit & Analytics Admin:** Persetujuan pengajuan sakit, sinkronisasi status ke tabel `attendances`, KPI dashboard, ranking kedisiplinan, serta laporan admin (`GET /admin/reports`) beserta kolom Foto Selfie & tanda tangan cetak.
4. **Backup, Keamanan HTTP & Kiosk TV:** Backup lokal + USB sync, `PRAGMA integrity_check`, restore snapshot, proteksi rute admin (`302`/`401`), proteksi API kiosk (`403` untuk key salah, `200` untuk key valid), CSP header.
5. **UI Karyawan & Offline:** Dashboard `/app` memuat tombol besar `CHECK-IN MASUK` & `CHECK-OUT PULANG`, layout memuat `capacitor-bridge.js`, halaman `/app/scan` memuat pratinjau selfie `#selfiePreviewImg` & tombol `#retakeSelfieBtn`, serta `public/offline.html` memuat latar `#FEFAF3` dan GIF base64.

## 2. Build & Verifikasi APK Android (`Gradle 8.2.1`)
- **Perintah:** `.\gradlew.bat assembleDebug assembleRelease --no-daemon`
- **Hasil:** `BUILD SUCCESSFUL` (`620 actionable tasks: 620 executed`)
- **Artefak yang Dihasilkan:**
  - Debug APK: `android/app/build/outputs/apk/debug/app-debug.apk` (`7.482.126` bytes)
  - Signed Release APK: `android/app/build/outputs/apk/release/app-release.apk` (`3.060.837` bytes)
- **Verifikasi Signature (`apksigner verify --print-certs`):** Lulus (`SHA-256: 9bce4c912a2a5313591b432ed8c988cdb03d8b6963f88cffd6714c168bae8d40`).

## 3. Pengujian Perangkat Fisik Android (Menunggu Eksekusi Lapangan)
Saat pengujian dilakukan (`adb devices`), tidak ada perangkat Android fisik atau emulator yang tersambung ke PC ini. Langkah pengujian manual di perangkat nyata (instalasi APK, izin GPS/kamera runtime, tombol Back, dan pemutusan jaringan) siap dijalankan menggunakan `INSTALLATION_GUIDE.md`.
