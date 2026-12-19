import { Capacitor } from '@capacitor/core'
import './lib/install-prompt'

const isNativeApp = Capacitor.isNativePlatform()

if (isNativeApp) {
  // Tombol kembali Android mengikuti riwayat navigasi aplikasi.
  void import('@capacitor/app').then(({ App }) => {
    void App.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) {
        window.history.back()
      } else {
        void App.exitApp()
      }
    })
  })
}

// Daftarkan service worker hanya pada build web produksi (bukan APK native),
// supaya aset APK yang dibundel tidak tertukar dengan cache lama.
if (import.meta.env.PROD && !isNativeApp && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error: unknown) => {
      console.error('Gagal mendaftarkan service worker:', error)
    })
  })
}
