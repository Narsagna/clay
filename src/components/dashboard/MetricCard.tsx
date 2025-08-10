'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useCrisisStore } from '@/store/crisis-store'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: string | number
  unit?: string
  status: 'good' | 'warning' | 'critical'
  subtitle?: string
  icon?: React.ReactNode
  trend?: {
    value: number
    label: string
  }
}

export function MetricCard({
  title,
  value,
  unit,
  status,
  subtitle,
  icon,
  trend
}: MetricCardProps) {
  const { currentCrisis } = useCrisisStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      case 'warning':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
      case 'critical':
        return 'bg-red-500/10 text-red-400 border-red-500/30'
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30'
    }
  }

  const getStatusDot = () => {
    switch (status) {
      case 'good':
        return 'bg-emerald-400'
      case 'warning':
        return 'bg-yellow-400'
      case 'critical':
        return 'bg-red-400'
      default:
        return 'bg-slate-400'
    }
  }

  const formatValue = (val: string | number) => {
    if (typeof val === 'number') {
      if (val >= 1000000) {
        return `${(val / 1000000).toFixed(1)}M`
      }
      if (val >= 1000) {
        return `${(val / 1000).toFixed(1)}K`
      }
      return val.toLocaleString()
    }
    return val
  }

  return (
    <Card className={cn(
      "relative overflow-hidden transition-all duration-300",
      currentCrisis === 'none' ? 'metric-card' : 'crisis-card'
    )}>
      {/* Status indicator line */}
      <div className={cn(
        "absolute top-0 left-0 right-0 h-1",
        status === 'good' ? 'bg-emerald-500' :
        status === 'warning' ? 'bg-yellow-500' :
        'bg-red-500'
      )} />

      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {icon && (
              <div className="text-muted-foreground">
                {icon}
              </div>
            )}
            <p className="metric-label">{title}</p>
          </div>

          <div className={cn("w-2 h-2 rounded-full", getStatusDot())} />
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="metric-value">
              {mounted ? formatValue(value) : '---'}
            </span>
            {unit && (
              <span className="text-sm text-muted-foreground font-mono">
                {unit}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between">
            <Badge className={cn("status-indicator", getStatusColor())}>
              {status.toUpperCase()}
            </Badge>

            {trend && mounted && (
              <div className="flex items-center gap-1 text-xs">
                <span className={cn(
                  "font-mono",
                  trend.value > 0 ? "text-emerald-400" : "text-red-400"
                )}>
                  {trend.value > 0 ? '+' : ''}{trend.value}%
                </span>
                <span className="text-muted-foreground">
                  {trend.label}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
