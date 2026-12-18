import './lib/install-prompt'

// Mendaftarkan service worker hanya pada build produksi, supaya HMR saat dev tidak ter-cache.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error: unknown) => {
      console.error('Gagal mendaftarkan service worker:', error)
    })
  })
}
