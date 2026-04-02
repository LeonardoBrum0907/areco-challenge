import { DashboardBody } from '../../components/dashboard/dashboard-body'
import { useDashboardMetrics } from '../../hooks/products/use-dashboard-metrics'

export function DashboardPage() {
  const { data, isLoading } = useDashboardMetrics()

  return (
    <section aria-label="Painel principal">
      <DashboardBody
        metrics={
          data ?? {
            totalProducts: 0,
            lowStockAlerts: 0,
            totalCategories: 0,
            inventoryValue: 0,
            categoryRows: [],
            recentActivity: [],
          }
        }
        isLoading={isLoading}
      />
    </section>
  )
}
