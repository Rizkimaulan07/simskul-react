import { useCallback, useEffect, useState } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed'
    platform: string
  }>
}

interface InstallState {
  canInstall: boolean
  isInstalled: boolean
  isIOS: boolean
}

let deferredPrompt: BeforeInstallPromptEvent | null = null
let installed = false
const listeners = new Set<() => void>()

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

function isIOSDevice() {
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  )
}

function snapshot(): InstallState {
  if (typeof window === 'undefined') {
    return { canInstall: false, isInstalled: false, isIOS: false }
  }
  return {
    canInstall: deferredPrompt !== null && !installed,
    isInstalled: installed || isStandalone(),
    isIOS: isIOSDevice() && !installed && !isStandalone(),
  }
}

function emit() {
  listeners.forEach((listener) => listener())
}

// Pasang pendengar lebih awal (dimuat dari src/pwa.ts) agar event tidak terlewat.
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferredPrompt = event as BeforeInstallPromptEvent
    emit()
  })
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    installed = true
    emit()
  })
}

export function useInstallApp() {
  const [state, setState] = useState<InstallState>(snapshot)

  useEffect(() => {
    const listener = () => setState(snapshot())
    listeners.add(listener)
    const media = window.matchMedia('(display-mode: standalone)')
    media.addEventListener('change', listener)
    return () => {
      listeners.delete(listener)
      media.removeEventListener('change', listener)
    }
  }, [])

  const install = useCallback(async () => {
    if (!deferredPrompt) return false
    await deferredPrompt.prompt()
    const choice = await deferredPrompt.userChoice
    if (choice.outcome === 'accepted') {
      installed = true
      deferredPrompt = null
    }
    emit()
    return choice.outcome === 'accepted'
  }, [])

  return { ...state, install }
}
