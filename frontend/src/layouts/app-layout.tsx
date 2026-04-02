import { Outlet } from 'react-router-dom'
import { AsideSideNavBarShell } from '../components/layout/aside-side-nav-bar-shell'

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AsideSideNavBarShell />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <main className="mx-auto w-full max-w-6xl flex-1 p-6 md:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
