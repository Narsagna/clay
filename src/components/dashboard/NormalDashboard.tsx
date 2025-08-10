'use client'

import { MetricCard } from './MetricCard'
import { useCrisisStore } from '@/store/crisis-store'
import {
  Server,
  Database,
  ShoppingCart,
  DollarSign,
  Users,
  CreditCard,
  Activity,
  Clock
} from 'lucide-react'

export function NormalDashboard() {
  const { metrics } = useCrisisStore()

  const getMetricStatus = (value: number, thresholds: { good: number; warning: number }) => {
    if (value >= thresholds.good) return 'good'
    if (value >= thresholds.warning) return 'warning'
    return 'critical'
  }

  const getLatencyStatus = (value: number) => {
    if (value <= 100) return 'good'
    if (value <= 500) return 'warning'
    return 'critical'
  }

  const getErrorRateStatus = (value: number) => {
    if (value <= 1) return 'good'
    if (value <= 5) return 'warning'
    return 'critical'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-emerald-400" />
          </div>
          <h1 className="text-3xl font-bold">ShopFlow Production Dashboard</h1>
        </div>
        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
        <span className="text-sm text-emerald-400 font-mono">OPERATIONAL</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricCard
          title="API Response"
          value={Math.round(metrics.apiResponseTime)}
          unit="ms"
          status={getLatencyStatus(metrics.apiResponseTime)}
          icon={<Server className="w-4 h-4" />}
          trend={{ value: -12, label: '24h' }}
        />

        <MetricCard
          title="Database Health"
          value={metrics.databaseHealth.toFixed(1)}
          unit="%"
          status={getMetricStatus(metrics.databaseHealth, { good: 95, warning: 85 })}
          icon={<Database className="w-4 h-4" />}
          trend={{ value: 0.2, label: '1h' }}
        />

        <MetricCard
          title="Orders"
          value={Math.round(metrics.ordersPerMinute)}
          unit="/min"
          status={getMetricStatus(metrics.ordersPerMinute, { good: 500, warning: 200 })}
          icon={<ShoppingCart className="w-4 h-4" />}
          trend={{ value: 8, label: '1h' }}
        />

        <MetricCard
          title="Revenue"
          value={`${(metrics.revenuePerHour / 1000).toFixed(1)}K`}
          unit="/hour"
          status={getMetricStatus(metrics.revenuePerHour, { good: 2000, warning: 1000 })}
          icon={<DollarSign className="w-4 h-4" />}
          trend={{ value: 15, label: '1h' }}
        />

        <MetricCard
          title="Active Users"
          value={metrics.activeShoppers.toLocaleString()}
          status={getMetricStatus(metrics.activeShoppers, { good: 10000, warning: 5000 })}
          icon={<Users className="w-4 h-4" />}
          trend={{ value: 5, label: '30m' }}
        />

        <MetricCard
          title="Payment Success"
          value={metrics.paymentSuccessRate.toFixed(1)}
          unit="%"
          status={getMetricStatus(metrics.paymentSuccessRate, { good: 90, warning: 80 })}
          icon={<CreditCard className="w-4 h-4" />}
          trend={{ value: 2, label: '1h' }}
        />

        <MetricCard
          title="Query Latency"
          value={Math.round(metrics.queryLatency)}
          unit="ms"
          status={getLatencyStatus(metrics.queryLatency)}
          icon={<Clock className="w-4 h-4" />}
          trend={{ value: -5, label: '1h' }}
        />

        <MetricCard
          title="Error Rate"
          value={metrics.errorRate.toFixed(2)}
          unit="%"
          status={getErrorRateStatus(metrics.errorRate)}
          icon={<Activity className="w-4 h-4" />}
          trend={{ value: -1, label: '24h' }}
        />

        <MetricCard
          title="Connections"
          value={Math.round(metrics.connectionPoolUsage)}
          unit="/200"
          status={getMetricStatus(200 - metrics.connectionPoolUsage, { good: 100, warning: 50 })}
          icon={<Database className="w-4 h-4" />}
          trend={{ value: -2, label: '1h' }}
        />
      </div>

      <div className="mt-6 p-3 bg-muted/30 rounded-lg border border-emerald-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full" />
            <span className="text-sm font-medium text-emerald-400">All systems operational</span>
          </div>
          <span className="text-sm text-muted-foreground font-mono">
            {metrics.activeShoppers.toLocaleString()} users • {Math.round(metrics.apiResponseTime)}ms
          </span>
        </div>
      </div>
    </div>
  )
}
