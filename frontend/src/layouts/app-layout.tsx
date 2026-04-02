import { Outlet } from 'react-router-dom'
import { AsideSideNavBarShell } from '../components/layout/aside-side-nav-bar-shell'

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AsideSideNavBarShell />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <main className="mx-auto w-full max-w-6xl flex-1 p-6 md:p-10">
          <header className="mb-8 rounded-2xl bg-slate-900 p-6 text-slate-50 shadow-lg">
            <p className="text-sm uppercase tracking-wide text-slate-300">
              Desafio Tecnico
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Frontend de Produtos
            </h1>
          </header>

          <Outlet />
        </main>
      </div>
    </div>
  )
}
