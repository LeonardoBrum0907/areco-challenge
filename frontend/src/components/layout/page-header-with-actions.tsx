import { ChevronRight, Download, Plus } from 'lucide-react'

export type PageHeaderWithActionsProps = {
  breadcrumbParent: string
  breadcrumbCurrent: string
  title: string
  description: string
  exportLabel?: string
  primaryLabel?: string
  onExport?: () => void
  onPrimaryAction?: () => void
}

export function PageHeaderWithActions({
  breadcrumbParent,
  breadcrumbCurrent,
  title,
  description,
  exportLabel = 'Exportar',
  primaryLabel = 'Novo produto',
  onExport,
  onPrimaryAction,
}: PageHeaderWithActionsProps) {
  return (
    <header className="flex flex-col items-stretch justify-between gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0 max-w-[464px] space-y-0">
        <nav
          className="flex items-center gap-2"
          aria-label="Trilha de navegação"
        >
          <span className="text-[11.2px] font-bold leading-normal tracking-[1.12px] text-[#434655]/60">
            {breadcrumbParent}
          </span>
          <ChevronRight
            className="h-3 w-3 shrink-0 text-[#434655]/60"
            strokeWidth={2.5}
            aria-hidden="true"
          />
          <span className="text-[11.2px] font-bold leading-normal tracking-[1.12px] text-[#004ac6]">
            {breadcrumbCurrent}
          </span>
        </nav>

        <h1 className="mt-2 text-[30px] font-extrabold leading-[1.2] tracking-[-0.75px] text-[#191c1e]">
          {title}
        </h1>

        <p className="mt-1 max-w-[464px] text-sm font-normal leading-[1.4285714285714286] text-[#434655]">
          {description}
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <button
          type="button"
          disabled
          onClick={onExport}
          className="inline-flex items-center gap-2 rounded-lg border border-[#c3c6d7]/10 bg-white px-4 py-2.5 text-sm font-semibold leading-[1.4285714285714286] text-[#434655] shadow-[0_1px_3.5px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#f7f9fb] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Download className="h-[9.33px] w-[9.33px]" strokeWidth={2} aria-hidden="true" />
          {exportLabel}
        </button>

        <button
          type="button"
          onClick={onPrimaryAction}
          className="inline-flex items-center gap-2 rounded-lg bg-linear-to-br from-[#2563eb] to-[#004ac6] px-6 py-2.5 text-sm font-bold leading-[1.4285714285714286] text-white shadow-[0_4px_14px_-4px_rgba(0,74,198,0.4),0_10px_26px_-3px_rgba(0,74,198,0.25)] transition-opacity hover:opacity-[0.96] active:opacity-90"
        >
          <Plus className="h-[11.67px] w-[11.67px]" strokeWidth={2.5} aria-hidden="true" />
          {primaryLabel}
        </button>
      </div>
    </header>
  )
}
