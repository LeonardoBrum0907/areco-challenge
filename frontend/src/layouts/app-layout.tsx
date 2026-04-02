import { Outlet } from 'react-router-dom'

export function AppLayout() {
  return (
    <main className="mx-auto w-full max-w-6xl p-6 md:p-10">
      <header className="mb-8 rounded-2xl bg-slate-900 p-6 text-slate-50 shadow-lg">
        <p className="text-sm uppercase tracking-wide text-slate-300">
          Desafio Tecnico
        </p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">Frontend de Produtos</h1>
      </header>

      <Outlet />
    </main>
  )
}
