/* Smart Attendance Capacitor Native Bridge (safe no-op in regular browsers) */
(function () {
  'use strict';

  const cap = window.Capacitor;
  const isNative = Boolean(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
  const plugins = (cap && cap.Plugins) || {};

  function showNetworkBanner(online) {
    let banner = document.getElementById('nativeNetworkBanner');
    if (online) {
      if (banner) banner.remove();
      return;
    }

    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'nativeNetworkBanner';
      banner.setAttribute('role', 'alert');
      banner.style.cssText =
        'position:sticky;top:0;z-index:9999;background:#b91c1c;color:#ffffff;' +
        'padding:10px 16px;font-size:0.88rem;font-weight:600;text-align:center;' +
        'box-shadow:0 2px 8px rgba(0,0,0,0.2);';
      banner.textContent =
        'Koneksi internet terputus. Absensi memerlukan koneksi aktif ke server.';
      document.body.prepend(banner);
    }
  }

  async function initNativeUi() {
    if (!isNative) return;

    try {
      if (plugins.StatusBar) {
        await plugins.StatusBar.setBackgroundColor({ color: '#0F1D3A' });
        await plugins.StatusBar.setStyle({ style: 'DARK' });
      }
    } catch (_) {}

    try {
      if (plugins.SplashScreen) {
        await plugins.SplashScreen.hide();
      }
    } catch (_) {}

    try {
      if (plugins.Network) {
        const status = await plugins.Network.getStatus();
        showNetworkBanner(Boolean(status && status.connected));
        plugins.Network.addListener('networkStatusChange', (st) => {
          showNetworkBanner(Boolean(st && st.connected));
        });
      }
    } catch (_) {}

    try {
      if (plugins.App) {
        plugins.App.addListener('backButton', ({ canGoBack }) => {
          const path = window.location.pathname || '/';
          if (path === '/app' || path === '/login' || path === '/admin' || !canGoBack) {
            plugins.App.exitApp();
          } else {
            window.history.back();
          }
        });
      }
    } catch (_) {}
  }

  // Expose native helpers for scanner.js while keeping browser fallback intact
  window.SmartAttendanceNative = {
    isNative: isNative,

    async ensureLocationPermission() {
      if (!isNative || !plugins.Geolocation) return true;
      try {
        const perm = await plugins.Geolocation.checkPermissions();
        if (perm && (perm.location === 'granted' || perm.coarseLocation === 'granted')) {
          return true;
        }
        const req = await plugins.Geolocation.requestPermissions();
        return Boolean(req && (req.location === 'granted' || req.coarseLocation === 'granted'));
      } catch (_) {
        return false;
      }
    },

    async watchGps(onSuccess, onError) {
      if (!isNative || !plugins.Geolocation) return null;
      const granted = await this.ensureLocationPermission();
      if (!granted) {
        onError({ code: 1, message: 'Izin lokasi ditolak di perangkat Android.' });
        return null;
      }
      try {
        return await plugins.Geolocation.watchPosition(
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 },
          (pos, err) => {
            if (err) {
              onError({ code: 2, message: err.message || 'Gagal membaca GPS.' });
              return;
            }
            if (pos && pos.coords) {
              onSuccess(pos);
            }
          }
        );
      } catch (err) {
        onError({ code: 2, message: (err && err.message) || 'GPS tidak tersedia.' });
        return null;
      }
    },

    async clearWatch(id) {
      if (!isNative || !plugins.Geolocation || id == null) return;
      try {
        await plugins.Geolocation.clearWatch({ id: String(id) });
      } catch (_) {}
    },

    async ensureCameraPermission() {
      if (!isNative || !plugins.Camera) return true;
      try {
        const perm = await plugins.Camera.checkPermissions();
        if (perm && perm.camera === 'granted') return true;
        const req = await plugins.Camera.requestPermissions({ permissions: ['camera'] });
        return Boolean(req && req.camera === 'granted');
      } catch (_) {
        return true; // Fall back to WebView getUserMedia prompt
      }
    },
  };

  window.addEventListener('online', () => showNetworkBanner(true));
  window.addEventListener('offline', () => showNetworkBanner(false));

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNativeUi);
  } else {
    initNativeUi();
  }
})();
