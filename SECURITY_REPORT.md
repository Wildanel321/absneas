# Security Report — Smart Attendance Android (Capacitor)

**Tanggal Audit:** 2026-12-03  
**Package ID:** `absen.kantor.tugaspti`

## 1. Keamanan Komunikasi & Transport
- **HTTPS-Only:** `capacitor.config.json` menetapkan `server.url: "https://absen.poliwangi.online/app"`, `cleartext: false`, dan `android.allowMixedContent: false`.
- **Android Network Hardening:** `android/app/src/main/AndroidManifest.xml` menetapkan `android:usesCleartextTraffic="false"` sehingga seluruh trafik HTTP tidak terenkripsi diblokir oleh sistem Android.
- **Debugging Dinonaktifkan:** `android.webContentsDebuggingEnabled` bernilai `false` pada konfigurasi produksi.

## 2. Keamanan Aplikasi Android & Signing
- **Backup Data Dinonaktifkan:** `android:allowBackup="false"` mencegah ekstraksi cookie sesi atau cache WebView melalui cadangan ADB/cloud.
- **Code Shrinking & Obfuscation:** Build release mengaktifkan `minifyEnabled true` dan `shrinkResources true` (R8).
- **Perlindungan Rahasia & Keystore:**
  - Tidak ada kredensial database, `APP_KEY`, atau API secret yang ditanamkan di dalam APK.
  - `android.keystore`, `keystore.properties`, `local.properties`, dan artefak build (`*.apk`, `*.aab`) dikecualikan dari Git melalui `.gitignore`.

## 3. Keamanan Backend & Anti-Fraud Absensi (Server-Side Truth)
- **Autentikasi & Sesi:** Cookie `SMARTATT_SID` memakai flag `HttpOnly`, `SameSite=Lax`, dan `Secure` saat HTTPS, ditambah proteksi CSRF (`X-CSRF-Token`) pada seluruh aksi `POST`.
- **Rate Limiting:** Percobaan login gagal dibatasi maksimal 5 kali dalam 15 menit (percobaan ke-6 diblokir HTTP `429`).
- **Validasi Lokasi & Waktu di Server:**
  - Validasi koordinat GPS (Haversine radius kantor & batas akurasi maksimal) serta jadwal kerja/keterlambatan selalu dievaluasi ulang di server (`AttendanceService::processScan()`).
  - Token QR dirotasi otomatis, ditandatangani HMAC, memiliki masa berlaku singkat (TTL), dan bersifat sekali pakai per karyawan (`qr_token_usages`).
- **Keamanan Offline:** Absensi saat perangkat offline **diblokir** baik di level UI (`scanner.js`) maupun Service Worker (`sw.js` mengembalikan `503`), sehingga pengguna tidak dapat memanipulasi waktu lokal atau melakukan absensi palsu secara offline.
- **Upload Selfie:** Foto selfie dikompresi, divalidasi formatnya oleh `EmployeeController`, disimpan di direktori non-publik `storage/photos/`, dan disajikan hanya melalui endpoint terautentikasi `/photo/{folder}/{file}`.
