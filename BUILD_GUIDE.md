# Build Guide — Smart Attendance Android APK

Panduan lengkap untuk membangun **Debug APK**, **Signed Release APK**, dan mengelola pembaruan aplikasi.

## 1. Struktur Konfigurasi
- `capacitor.config.json`:
  - `appId`: `absen.kantor.tugaspti`
  - `appName`: `Smart Attendance`
  - `server.url`: `https://absen.poliwangi.online/app` (HTTPS-only)
  - `webDir`: `capacitor-www` (fallback offline lokal)
- `android/app/src/main/AndroidManifest.xml`:
  - Izin: `INTERNET`, `ACCESS_NETWORK_STATE`, `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `CAMERA`
  - Keamanan: `android:usesCleartextTraffic="false"`, `android:allowBackup="false"`

## 2. Konfigurasi Signing Key (Release)
Keystore permanen disimpan **di luar repository GitHub** dan dikonfigurasi melalui `android/keystore.properties` (yang diabaikan oleh `.gitignore`):

```properties
storeFile=C:\\Users\\Willcuy\\Documents\\GitHub\\absneas-twa\\android.keystore
storePassword=PASSWORD_KEYSTORE_ANDA
keyAlias=android
keyPassword=PASSWORD_KEY_ANDA
```

> **Peringatan Penting:** Jangan pernah meng-commit `*.keystore` atau `keystore.properties` ke GitHub, dan jangan mengganti signing key saat merilis pembaruan APK.

## 3. Perintah Build APK (PowerShell)

### Sinkronisasi Perubahan Web/Config
```powershell
npx cap sync android
```

### Build Debug APK (Untuk Pengujian Cepat)
```powershell
cd android
.\gradlew.bat assembleDebug --no-daemon
```
Output: `android/app/build/outputs/apk/debug/app-debug.apk`

### Build Signed Release APK (Untuk Distribusi Karyawan)
```powershell
cd android
.\gradlew.bat assembleRelease --no-daemon
```
Output: `android/app/build/outputs/apk/release/app-release.apk`

### Verifikasi Tanda Tangan APK
```powershell
& "$env:LOCALAPPDATA\Android\Sdk\build-tools\36.0.0\apksigner.bat" verify --print-certs "android\app\build\outputs\apk\release\app-release.apk"
```

## 4. Cara Update Aplikasi
- **Update Konten / Fitur Web (PHP, CSS, JS):** Cukup deploy ke server `https://absen.poliwangi.online`. Aplikasi Android otomatis memuat pembaruan tanpa perlu membuat APK baru.
- **Update Konfigurasi Native / Ikon / Plugin:** Naikkan `versionCode` dan `versionName` di `android/app/build.gradle`, jalankan `npx cap sync android`, lalu jalankan `.\gradlew.bat assembleRelease`.

## 5. Troubleshooting Umum
- **Gradle gagal karena Java version:** Pastikan `JAVA_HOME` menunjuk ke JDK 17 (`java -version` = 17.x).
- **SDK location not found:** Pastikan `android/local.properties` atau env `ANDROID_HOME` mengarah ke folder Android SDK.
- **Error R8/ProGuard saat release:** Periksa log Gradle; saat ini `minifyEnabled true` menggunakan `proguard-android.txt` dan `proguard-rules.pro`.
