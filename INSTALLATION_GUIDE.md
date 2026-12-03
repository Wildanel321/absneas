# Panduan Instalasi — Smart Attendance Android (APK)

Panduan praktis untuk karyawan dan administrator dalam menginstal serta menggunakan aplikasi Android **Smart Attendance**.

## 1. Instalasi di HP Android (Manual via File APK)
1. Unduh file **`app-release.apk`** yang dibagikan oleh administrator (via WhatsApp, Telegram, Google Drive, atau tautan internal kantor).
2. Ketuk file `app-release.apk` yang sudah selesai diunduh.
3. Jika muncul peringatan keamanan *"Demi keamanan, ponsel Anda tidak diizinkan menginstal aplikasi yang tidak dikenal dari sumber ini"*:
   - Tekan **Pengaturan / Settings**.
   - Aktifkan **Izinkan dari sumber ini** (*Allow from this source*) untuk WhatsApp/Browser/File Manager yang Anda gunakan.
   - Kembali dan tekan **Instal**.
4. Setelah selesai, tekan **Buka**.

## 2. Pengaturan Izin Pertama Kali
Saat pertama kali menggunakan fitur absensi:
- **Izin Lokasi (GPS):** Pilih **Saat aplikasi digunakan** (*While using the app*) dan pastikan **Lokasi / GPS Akurasi Tinggi** pada ponsel dalam keadaan aktif.
- **Izin Kamera:** Pilih **Saat aplikasi digunakan** agar aplikasi dapat memindai QR Code pada monitor kantor dan mengambil foto selfie absensi.

## 3. Cara Penggunaan Singkat
1. **Login:** Masukkan `username` dan `password` yang diberikan admin kantor.
2. **Check-in (Masuk):** Pada halaman Beranda, tekan tombol besar **CHECK-IN MASUK** -> tekan **Mulai Kamera** -> arahkan ke QR Code di monitor TV kantor -> ambil foto selfie -> periksa pratinjau lalu tekan **Kirim Absensi**.
3. **Check-out (Pulang):** Pada jam pulang, tekan tombol **CHECK-OUT PULANG** dan ulangi pemindaian QR.
4. **Riwayat & Profil:** Gunakan pintasan **Riwayat Absensi** / **Profil Saya** atau bilah navigasi bawah.

## 4. Instalasi via ADB (Untuk Tim IT / QA)
```powershell
adb install -r "android\app\build\outputs\apk\release\app-release.apk"
```
*(Gunakan `-r` untuk memperbarui aplikasi tanpa menghapus data sesi login yang sudah ada).*
