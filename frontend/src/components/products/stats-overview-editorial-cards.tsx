import { AlertTriangle, ClipboardList, Wallet } from 'lucide-react'

/**
 * Stats Overview (Editorial Cards) — tokens do Pencil (areco-frontend.pen, nó `shlfQ`).
 * Cards: Total de SKUs | Itens com estoque baixo | Valor do inventário
 */
export type EditorialStatsOverview = {
  totalSkus: number
  lowStockCount: number
  inventoryValue: number
  /** Ex.: "+12% no mês" — exibido só se informado (sem dado da API, omitir). */
  monthlyGrowthLabel?: string
}

type StatsOverviewEditorialCardsProps = {
  stats: EditorialStatsOverview
  isLoading?: boolean
}

function formatInt(n: number) {
  return n.toLocaleString('pt-BR')
}

function formatCurrencyBRL(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function StatsOverviewEditorialCards({
  stats,
  isLoading,
}: StatsOverviewEditorialCardsProps) {
  return (
    <section
      className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
      aria-label="Visão geral do catálogo"
    >
      {/* Card 1 — Total de SKUs */}
      <article className="flex min-h-[158px] flex-col rounded-xl border border-[#c3c6d7]/5 bg-white p-[25px] shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#dbe1ff]">
            <ClipboardList
              className="h-5 w-5 text-[#004ac6]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
          {stats.monthlyGrowthLabel ? (
            <span className="rounded-full bg-[#f0fdf4] px-2 py-1 text-[10.4px] font-bold leading-4 tracking-tight text-[#16a34a]">
              {stats.monthlyGrowthLabel}
            </span>
          ) : null}
        </div>
        <p className="mt-4 text-[10.4px] font-medium leading-6 tracking-[0.52px] text-[#434655]/70">
          Total de SKUs
        </p>
        <p className="mt-1 text-2xl font-black leading-8 tracking-tight text-[#191c1e] tabular-nums">
          {isLoading ? (
            <span className="inline-block h-8 w-20 animate-pulse rounded bg-[#f2f4f6]" />
          ) : (
            formatInt(stats.totalSkus)
          )}
        </p>
      </article>

      {/* Card 2 — Estoque baixo */}
      <article className="flex min-h-[158px] flex-col rounded-xl border border-[#c3c6d7]/5 bg-white p-[25px] shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ffdbcd]">
            <AlertTriangle
              className="h-[19px] w-[22px] text-[#943700]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
          <span className="rounded-full bg-[#ffdbcd]/30 px-2 py-1 text-[10.4px] font-bold leading-4 tracking-tight text-[#943700]">
            Precisa de atenção
          </span>
        </div>
        <p className="mt-4 text-[10.4px] font-medium leading-6 tracking-[0.52px] text-[#434655]/70">
          Itens com estoque baixo
        </p>
        <p className="mt-1 text-2xl font-black leading-8 tracking-tight text-[#191c1e] tabular-nums">
          {isLoading ? (
            <span className="inline-block h-8 w-12 animate-pulse rounded bg-[#f2f4f6]" />
          ) : (
            formatInt(stats.lowStockCount)
          )}
        </p>
      </article>

      {/* Card 3 — Valor do inventário */}
      <article className="flex min-h-[158px] flex-col rounded-xl border border-[#c3c6d7]/5 bg-white p-[25px] shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#dbe1ff]">
            <Wallet
              className="h-4 w-[22px] text-[#394c84]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
          <span className="rounded-full bg-[#dbe1ff]/30 px-2 py-1 text-[10.4px] font-bold leading-4 tracking-tight text-[#394c84]">
            Valor de mercado
          </span>
        </div>
        <p className="mt-4 text-[10.4px] font-medium leading-6 tracking-[0.52px] text-[#434655]/70">
          Valor do inventário
        </p>
        <p className="mt-1 text-2xl font-black leading-8 tracking-tight text-[#191c1e] tabular-nums">
          {isLoading ? (
            <span className="inline-block h-8 w-40 animate-pulse rounded bg-[#f2f4f6]" />
          ) : (
            formatCurrencyBRL(stats.inventoryValue)
          )}
        </p>
      </article>
    </section>
  )
}
