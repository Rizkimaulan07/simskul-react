import { Download, Share2, Smartphone } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { useInstallApp } from '@/lib/install-prompt'
import { cn } from '@/lib/utils'

function useInstallAction() {
  const { canInstall, isInstalled, isIOS, install } = useInstallApp()
  const [showGuide, setShowGuide] = useState(false)

  const handleClick = async () => {
    if (!canInstall) {
      setShowGuide(true)
      return
    }
    const accepted = await install()
    if (accepted) {
      toast.success('SIMSKUL sedang dipasang', {
        description: 'Ikon aplikasi akan muncul di layar utama.',
      })
    }
  }

  return { isInstalled, isIOS, showGuide, setShowGuide, handleClick }
}

function InstallGuideDialog({
  open,
  onOpenChange,
  isIOS,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  isIOS: boolean
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Pasang SIMSKUL di perangkat Anda"
      description="Aplikasi dipasang langsung dari browser, tanpa unduh file APK."
      size="sm"
      footer={<Button onClick={() => onOpenChange(false)}>Mengerti</Button>}
    >
      <div className="flex items-start gap-3 rounded-xl border border-primary/15 bg-primary/5 p-3 text-sm text-foreground">
        <Smartphone className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="leading-relaxed">
          Pastikan halaman dibuka lewat <strong>HTTPS</strong>. Buka kembali setelah online agar
          tombol install otomatis muncul.
        </p>
      </div>
      <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
        {isIOS ? (
          <>
            <li>1. Buka halaman ini di aplikasi Safari.</li>
            <li className="flex flex-wrap items-center gap-1.5">
              2. Ketuk tombol Bagikan <Share2 className="inline size-3.5" /> di bawah layar.
            </li>
            <li>3. Pilih “Tambahkan ke Layar Utama”.</li>
            <li>4. Konfirmasi, lalu ikon SIMSKUL siap dipakai.</li>
          </>
        ) : (
          <>
            <li>1. Buka menu browser (ikon ⋮ di Chrome Android).</li>
            <li>2. Pilih “Install app” atau “Tambahkan ke layar utama”.</li>
            <li>3. Konfirmasi, lalu ikon SIMSKUL siap dipakai.</li>
          </>
        )}
      </ol>
    </Dialog>
  )
}

/** Item "Download Aplikasi" di daftar Menu Utama sidebar. */
export function InstallAppMenuItem() {
  const { isInstalled, isIOS, showGuide, setShowGuide, handleClick } = useInstallAction()

  if (isInstalled) return null

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title="Download aplikasi SIMSKUL"
        className={cn(
          'group relative flex w-full items-center gap-3 rounded-xl border border-primary/15 bg-primary/[0.08] px-3 py-2.5 text-[13px] font-bold text-primary shadow-sm transition-all hover:bg-primary/[0.14] dark:border-primary/25 dark:bg-primary/15 dark:hover:bg-primary/20',
        )}
      >
        <span className="absolute left-0 h-5 w-[3px] rounded-r-full bg-primary" />
        <Download className="size-[18px] text-primary" />
        <span className="flex-1 truncate text-left">Download Aplikasi</span>
      </button>
      <InstallGuideDialog
        open={showGuide}
        onOpenChange={setShowGuide}
        isIOS={isIOS}
      />
    </>
  )
}

/** Tombol ringkas untuk header (opsional). */
export function InstallAppButton() {
  const { isInstalled, isIOS, showGuide, setShowGuide, handleClick } = useInstallAction()

  if (isInstalled) return null

  return (
    <>
      <Button
        variant="soft"
        size="sm"
        onClick={handleClick}
        aria-label="Download aplikasi SIMSKUL"
        title="Download aplikasi SIMSKUL"
      >
        <Download />
        <span className="hidden md:inline">Download App</span>
      </Button>
      <InstallGuideDialog open={showGuide} onOpenChange={setShowGuide} isIOS={isIOS} />
    </>
  )
}

/** Banner penuh di bawah header (opsional). */
export function InstallAppBanner() {
  const { isInstalled, isIOS, showGuide, setShowGuide, handleClick } = useInstallAction()

  if (isInstalled) return null

  return (
    <>
      <div className="relative z-10 border-b border-primary/10 bg-primary/5 print:hidden">
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Download className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-foreground">
              Pasang SIMSKUL di perangkat Anda
            </p>
            <p className="hidden truncate text-[11px] text-muted-foreground sm:block">
              Sekali download, aplikasi langsung masuk layar utama.
            </p>
          </div>
          <Button variant="soft" size="sm" onClick={handleClick} aria-label="Download aplikasi SIMSKUL">
            Download App
          </Button>
        </div>
      </div>
      <InstallGuideDialog open={showGuide} onOpenChange={setShowGuide} isIOS={isIOS} />
    </>
  )
}
