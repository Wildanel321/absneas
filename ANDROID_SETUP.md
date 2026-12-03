# Android Setup Guide — Smart Attendance (Capacitor)

Dokumen ini menjelaskan konfigurasi environment pengembangan Android untuk membungkus PWA **Smart Attendance** menjadi aplikasi Android menggunakan **Capacitor v6**.

## 1. Prasyarat Sistem (Terverifikasi di Windows 11)
- **Node.js LTS:** `v24.16.0` & **npm:** `11.13.0`
- **Java Development Kit (JDK):** `OpenJDK 17.0.20.1` (Eclipse Adoptium) — **wajib JDK 17** untuk kompatibilitas Capacitor v6 & Android Gradle Plugin 8.2.x.
- **Android SDK:** Terpasang di `%LOCALAPPDATA%\Android\Sdk` dengan:
  - `platforms/android-34` (atau lebih baru)
  - `build-tools/34.0.0`+
  - `platform-tools` (`adb`)

## 2. Variabel Environment PowerShell
```powershell
$sdkPath = "$env:LOCALAPPDATA\Android\Sdk"
[Environment]::SetEnvironmentVariable("ANDROID_HOME", $sdkPath, "User")
$currentPath = [Environment]::GetEnvironmentVariable("PATH", "User")
$platformTools = "$sdkPath\platform-tools"
if ($currentPath -notlike "*$platformTools*") {
    [Environment]::SetEnvironmentVariable("PATH", "$currentPath;$platformTools", "User")
}
```

## 3. Verifikasi Environment
```powershell
node -v
npm -v
java -version
adb version
```

## 4. Instalasi & Sinkronisasi Capacitor
```powershell
# Instal dependensi Capacitor & plugin native
npm install

# Sinkronisasi konfigurasi & plugin ke folder android/
npx cap sync android
```

## 5. Daftar Plugin Capacitor yang Digunakan
- `@capacitor/core` & `@capacitor/android` (`^6.2.0`)
- `@capacitor/app` — Penanganan tombol Back hardware Android.
- `@capacitor/camera` — Permintaan izin kamera runtime untuk QR & selfie.
- `@capacitor/geolocation` — Permintaan izin & pembacaan GPS akurasi tinggi.
- `@capacitor/network` — Deteksi koneksi offline/online secara real-time.
- `@capacitor/preferences` — Penyimpanan preferensi lokal ringan.
- `@capacitor/splash-screen` — Layar pembuka `#0F1D3A`.
- `@capacitor/status-bar` — Pewarnaan status bar `#0F1D3A`.

## 6. Membuka di Android Studio
```powershell
npx cap open android
```
Pastikan file `android/local.properties` berisi path SDK lokal:
```properties
sdk.dir=C\:\\Users\\Willcuy\\AppData\\Local\\Android\\Sdk
```
