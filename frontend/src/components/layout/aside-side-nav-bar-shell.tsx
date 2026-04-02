import { memo } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

function navItemClass(isActive: boolean) {
  return [
    'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
    isActive
      ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80'
      : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900',
  ].join(' ')
}

function useCatalogNavActive() {
  const { pathname } = useLocation()
  return pathname === '/products' || pathname.startsWith('/products/')
}

function useDashboardNavActive() {
  const { pathname } = useLocation()
  return pathname === '/'
}

export const AsideSideNavBarShell = memo(function AsideSideNavBarShell() {
  const catalogActive = useCatalogNavActive()
  const dashboardActive = useDashboardNavActive()

  return (
    <aside
      className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-slate-100 py-6"
      aria-label="Navegação principal"
    >
      <div className="px-4 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Catálogo
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-4" aria-label="Seções">
        <NavLink
          to="/"
          end
          className={() => navItemClass(dashboardActive)}
          aria-current={dashboardActive ? 'page' : undefined}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/products"
          className={() => navItemClass(catalogActive)}
          aria-current={catalogActive ? 'page' : undefined}
        >
          Produtos
        </NavLink>
      </nav>
    </aside>
  )
})

AsideSideNavBarShell.displayName = 'AsideSideNavBarShell'
