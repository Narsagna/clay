'use client'

import { useCrisisStore } from '@/store/crisis-store'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  AlertTriangle,
  Clock,
  DollarSign,
  Users,
  Activity,
  Database
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

export function CrisisHeader() {
  const {
    alerts,
    crisisStartTime,
    metrics,
    recoveryProgress
  } = useCrisisStore()

  const criticalAlerts = alerts.filter(alert => !alert.resolved)
  const revenueImpact = Math.round((2800 - metrics.revenuePerHour) / 60 * 1000) / 1000 // per minute
  const failedPurchases = Math.round((800 - metrics.ordersPerMinute) * 5) // last 5 minutes

  return (
    <div className="bg-red-950/20 border border-red-900/50 rounded-lg p-6 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-red-400 animate-pulse" />
          <h1 className="text-2xl font-bold text-red-400">DATABASE CRISIS</h1>
        </div>
        <Badge variant="destructive" className="font-mono animate-pulse">
          ACTIVE
        </Badge>
        {crisisStartTime && (
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="font-mono">
              {formatDistanceToNow(crisisStartTime, { addSuffix: true })}
            </span>
          </div>
        )}
      </div>

      <div className="space-y-3 mb-6">
        <div className="text-red-200">
          <Database className="w-4 h-4 inline mr-2" />
          <span className="font-medium">ShopFlow product catalog queries timing out</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm font-mono">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">├── Affected:</span>
            <span className="text-red-200">Product search, user checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-yellow-400" />
            <span className="text-muted-foreground">Business Impact:</span>
            <span className="text-yellow-200 font-bold">
              ${revenueImpact}K/minute revenue loss
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-orange-400" />
            <span className="text-muted-foreground">Customer Impact:</span>
            <span className="text-orange-200">
              {failedPurchases} failed purchases (5min)
            </span>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="space-y-2 mb-4">
        {criticalAlerts.map((alert) => (
          <div key={alert.id} className="flex items-start gap-3 p-3 bg-red-950/30 rounded border border-red-900/30">
            <Activity className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-red-200">{alert.title}</span>
                <Badge variant="destructive" className="text-xs">
                  {alert.severity.toUpperCase()}
                </Badge>
              </div>
              <p className="text-sm text-red-300/80">{alert.description}</p>
              {alert.impact && (
                <p className="text-xs text-yellow-200 mt-1 font-mono">
                  Impact: {alert.impact}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Recovery Progress */}
      {recoveryProgress > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-emerald-400">Recovery Progress</span>
            <span className="text-sm font-mono text-emerald-400">{recoveryProgress}%</span>
          </div>
          <Progress value={recoveryProgress} className="h-2" />
          <p className="text-xs text-muted-foreground">
            Executing recovery actions and monitoring system restoration...
          </p>
        </div>
      )}
    </div>
  )
}
