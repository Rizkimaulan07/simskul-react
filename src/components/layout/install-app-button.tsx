import { Download } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useInstallApp } from '@/lib/install-prompt'
import { cn } from '@/lib/utils'

function useInstallAction() {
  const { canInstall, isInstalled, install } = useInstallApp()

  const handleClick = async () => {
    if (!canInstall) {
      toast.info('Pemasangan belum tersedia di browser ini.')
      return
    }

    const accepted = await install()
    if (accepted) {
      toast.success('SIMSKUL sedang dipasang', {
        description: 'Ikon aplikasi akan muncul di layar utama.',
      })
    }
  }

  return {
    isInstalled,
    handleClick,
  }
}

/** Item "Download Aplikasi" di daftar Menu Utama sidebar. */
export function InstallAppMenuItem() {
  const { isInstalled, handleClick } = useInstallAction()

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
    </>
  )
}

/** Tombol ringkas untuk header (opsional). */
export function InstallAppButton() {
  const { isInstalled, handleClick } = useInstallAction()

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
    </>
  )
}

/** Banner penuh di bawah header (opsional). */
export function InstallAppBanner() {
  const { isInstalled, handleClick } = useInstallAction()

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
    </>
  )
}
