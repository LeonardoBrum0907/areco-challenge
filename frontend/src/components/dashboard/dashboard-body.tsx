import {
  AlertTriangle,
  Boxes,
  CircleDot,
  Layers3,
  Package,
  Wallet,
} from 'lucide-react'
import type { DashboardMetrics } from '../../hooks/products/use-dashboard-metrics'

type DashboardBodyProps = {
  metrics: DashboardMetrics
  isLoading: boolean
}

function cardClass() {
  return 'rounded-xl border border-[#c3c6d7]/10 bg-white shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]'
}

function formatMoney(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
}

function toneClass(tone: 'info' | 'warn' | 'danger' | 'neutral') {
  if (tone === 'danger') return 'text-[#ba1a1a] border-[#f7c2c2]/60'
  if (tone === 'warn') return 'text-[#943700] border-[#ffdbcd]'
  if (tone === 'neutral') return 'text-[#495c95] border-[#acbfff]'
  return 'text-[#004ac6] border-[#dbe1ff]'
}

export function DashboardBody({ metrics, isLoading }: DashboardBodyProps) {
  const maxUnits = metrics.categoryRows[0]?.units ?? 1

  return (
    <section className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium tracking-[0.6px] text-[#004ac6]">Visão geral</p>
          <h1 className="text-3xl font-bold leading-tight text-[#191c1e]">Dashboard</h1>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-4">
        <article className={`${cardClass()} p-6`}>
          <div className="mb-5 inline-flex rounded-lg bg-[#dbe1ff] p-3 text-[#004ac6]">
            <Package size={20} />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.6px] text-[#434655]">Total de produtos</p>
          <p className="mt-1 text-3xl font-extrabold text-[#191c1e]">
            {isLoading ? '...' : metrics.totalProducts.toLocaleString('pt-BR')}
          </p>
        </article>

        <article className={`${cardClass()} p-6`}>
          <div className="mb-5 inline-flex rounded-lg bg-[#ffdad6] p-3 text-[#ba1a1a]">
            <AlertTriangle size={20} />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.6px] text-[#434655]">Alertas de estoque baixo</p>
          <p className="mt-1 text-3xl font-extrabold text-[#191c1e]">
            {isLoading ? '...' : metrics.lowStockAlerts.toLocaleString('pt-BR')}
          </p>
        </article>

        <article className={`${cardClass()} p-6`}>
          <div className="mb-5 inline-flex rounded-lg bg-[#acbfff] p-3 text-[#495c95]">
            <Layers3 size={20} />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.6px] text-[#434655]">Total de categorias</p>
          <p className="mt-1 text-3xl font-extrabold text-[#191c1e]">
            {isLoading ? '...' : metrics.totalCategories.toLocaleString('pt-BR')}
          </p>
        </article>

        <article className={`${cardClass()} p-6`}>
          <div className="mb-5 inline-flex rounded-lg bg-[#ffdbcd] p-3 text-[#943700]">
            <Wallet size={20} />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.6px] text-[#434655]">Valor do inventário</p>
          <p className="mt-1 text-3xl font-extrabold text-[#191c1e]">{isLoading ? '...' : formatMoney(metrics.inventoryValue)}</p>
        </article>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <article className={`${cardClass()} p-8`}>
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#191c1e]">Produtos por categoria</h2>
              <p className="text-sm text-[#434655]">Distribuição do inventário nos principais setores</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#434655]">
              <span className="inline-flex items-center gap-1">
                <CircleDot size={10} className="text-[#004ac6]" /> Em estoque
              </span>
              <span className="inline-flex items-center gap-1">
                <CircleDot size={10} className="text-[#acbfff]" /> Pendente de reposição
              </span>
            </div>
          </div>

          <div className="space-y-6">
            {isLoading &&
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="space-y-2">
                  <div className="h-4 w-36 animate-pulse rounded bg-[#f2f4f6]" />
                  <div className="h-4 w-full animate-pulse rounded-full bg-[#f2f4f6]" />
                </div>
              ))}

            {!isLoading &&
              metrics.categoryRows.map((row) => {
                const usedRatio = Math.max(0.05, row.units / maxUnits)
                const restRatio = Math.max(0, 1 - usedRatio)

                return (
                  <div key={row.category} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#191c1e]">{row.category}</span>
                      <span className="font-semibold text-[#434655]">{row.units} unidades</span>
                    </div>
                    <div className="flex h-4 overflow-hidden rounded-full bg-[#f2f4f6]">
                      <div className="h-full bg-[#004ac6]" style={{ width: `${usedRatio * 100}%` }} />
                      <div className="h-full bg-[#acbfff]" style={{ width: `${restRatio * 100}%` }} />
                    </div>
                  </div>
                )
              })}
          </div>
        </article>

        <article className={`${cardClass()} p-8`}>
          <h2 className="mb-6 text-lg font-bold text-[#191c1e]">Atividade recente</h2>
          <div className="space-y-6 border-l-2 border-[#c3c6d733] pl-5">
            {isLoading &&
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="space-y-2">
                  <div className="h-4 w-32 animate-pulse rounded bg-[#f2f4f6]" />
                  <div className="h-3 w-40 animate-pulse rounded bg-[#f2f4f6]" />
                </div>
              ))}

            {!isLoading &&
              metrics.recentActivity.map((item) => (
                <div key={item.id} className="relative">
                  <span
                    className={`absolute -left-[30px] top-0 inline-flex h-5 w-5 items-center justify-center rounded-full border bg-white text-[10px] ${toneClass(item.tone)}`}
                  >
                    <Boxes size={10} />
                  </span>
                  <p className="text-sm font-semibold text-[#191c1e]">{item.title}</p>
                  <p className="text-xs text-[#434655]">{item.detail}</p>
                  <p className="mt-1 text-xs text-[#434655]/70">{item.timeLabel}</p>
                </div>
              ))}
          </div>
        </article>
      </div>
    </section>
  )
}
