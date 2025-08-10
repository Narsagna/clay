'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useCrisisStore } from '@/store/crisis-store'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Activity,
  Database,
  AlertTriangle,
  BarChart3,
  Settings,
  Shield,
  Server,
  Users,
  Bell,
  Zap,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  TrendingUp,
  Clock,
  HelpCircle,
  Search,
  DollarSign,
  FileText,
  TestTube,
  Wrench
} from 'lucide-react'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  isTestMode?: boolean
}

interface NavigationItem {
  id: string
  label: string
  icon: React.ElementType
  badge: string | null
  category: string
  shortcut: string
}

export function Sidebar({ collapsed, onToggle, isTestMode = false }: SidebarProps) {
  const { currentCrisis, alerts, metrics } = useCrisisStore()
  const [activeItem, setActiveItem] = useState('dashboard')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const criticalAlerts = alerts.filter(alert => !alert.resolved && alert.severity === 'critical').length
  const totalAlerts = alerts.filter(alert => !alert.resolved).length

  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
      category: 'main',
      shortcut: '⌘1'
    },
    {
      id: 'metrics',
      label: 'Metrics',
      icon: Activity,
      badge: currentCrisis !== 'none' ? 'CRISIS' : null,
      category: 'monitoring',
      shortcut: '⌘2'
    },
    {
      id: 'database',
      label: 'Database',
      icon: Database,
      badge: currentCrisis === 'database' ? 'FAILING' : null,
      category: 'monitoring',
      shortcut: '⌘3'
    },
    {
      id: 'alerts',
      label: 'Alerts',
      icon: AlertTriangle,
      badge: totalAlerts > 0 ? totalAlerts.toString() : null,
      category: 'monitoring',
      shortcut: '⌘4'
    },
    {
      id: 'performance',
      label: 'Performance',
      icon: BarChart3,
      badge: null,
      category: 'analytics',
      shortcut: '⌘5'
    },
    {
      id: 'users',
      label: 'Users',
      icon: Users,
      badge: null,
      category: 'analytics',
      shortcut: '⌘6'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      badge: null,
      category: 'config',
      shortcut: '⌘7'
    }
  ]

  const quickStats = [
    {
      label: 'API Latency',
      value: `${Math.round(metrics.apiResponseTime)}ms`,
      status: metrics.apiResponseTime < 100 ? 'good' : metrics.apiResponseTime < 500 ? 'warning' : 'critical',
      icon: Clock,
      trend: metrics.apiResponseTime < 100 ? '↓' : metrics.apiResponseTime > 1000 ? '↑↑' : '↑'
    },
    {
      label: 'Order Flow',
      value: Math.round(metrics.ordersPerMinute).toString(),
      status: metrics.ordersPerMinute > 500 ? 'good' : metrics.ordersPerMinute > 200 ? 'warning' : 'critical',
      icon: ShoppingCart,
      trend: metrics.ordersPerMinute > 700 ? '↑' : metrics.ordersPerMinute < 300 ? '↓↓' : '→'
    },
    {
      label: 'DB Health',
      value: `${metrics.databaseHealth.toFixed(1)}%`,
      status: metrics.databaseHealth > 95 ? 'good' : metrics.databaseHealth > 80 ? 'warning' : 'critical',
      icon: Database,
      trend: metrics.databaseHealth > 95 ? '↑' : metrics.databaseHealth < 80 ? '↓↓' : '↓'
    },
    {
      label: 'Revenue/hr',
      value: `${(metrics.revenuePerHour / 1000).toFixed(1)}K`,
      status: metrics.revenuePerHour > 2000 ? 'good' : metrics.revenuePerHour > 1000 ? 'warning' : 'critical',
      icon: DollarSign,
      trend: metrics.revenuePerHour > 2500 ? '↑' : metrics.revenuePerHour < 1000 ? '↓↓' : '→'
    },
    {
      label: 'Error Rate',
      value: `${metrics.errorRate.toFixed(2)}%`,
      status: metrics.errorRate < 1 ? 'good' : metrics.errorRate < 5 ? 'warning' : 'critical',
      icon: AlertTriangle,
      trend: metrics.errorRate < 1 ? '↓' : metrics.errorRate > 10 ? '↑↑' : '↑'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-emerald-400'
      case 'warning': return 'text-yellow-400'
      case 'critical': return 'text-red-400'
      default: return 'text-slate-400'
    }
  }

  const getBadgeVariant = (item: NavigationItem) => {
    if (item.id === 'alerts' && criticalAlerts > 0) return 'destructive'
    if (item.id === 'database' && currentCrisis === 'database') return 'destructive'
    if (item.id === 'metrics' && currentCrisis !== 'none') return 'destructive'
    return 'secondary'
  }

  return (
    <motion.div
      className={cn(
        "relative h-screen bg-slate-900/50 border-r border-slate-700/50 backdrop-blur-sm flex flex-col",
        currentCrisis !== 'none' && "border-red-900/30"
      )}
      initial={{ width: collapsed ? 64 : 280 }}
      animate={{ width: collapsed ? 64 : 280 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h2 className="font-bold text-white text-sm">ShopFlow</h2>
                <p className="text-xs text-slate-400">Production Monitor</p>
              </div>
            </div>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="w-8 h-8 p-0"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Crisis Status Banner */}
        {currentCrisis !== 'none' && !collapsed && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-3 bg-red-950/30 border border-red-900/50 rounded-lg relative overflow-hidden"
          >
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent animate-pulse" />

            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-red-400 animate-pulse" />
                <span className="text-xs font-medium text-red-200">DATABASE CRISIS</span>
                <Badge variant="destructive" className="text-xs px-1.5 py-0.5 ml-auto">
                  ACTIVE
                </Badge>
              </div>

              <div className="space-y-1 text-xs">
                <p className="text-red-300/80">
                  Query timeouts affecting checkout
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-red-400">Impact:</span>
                  <span className="font-mono text-yellow-300">
                    {mounted ? `${Math.round((2800 - metrics.revenuePerHour) / 60 * 1000) / 1000}K/min` : 'Calculating...'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-red-400">Alerts:</span>
                  <span className="font-mono text-red-300">
                    {mounted ? `${totalAlerts} active` : 'Loading...'}
                  </span>
                </div>
              </div>

              <button className="w-full mt-2 py-1.5 px-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 rounded text-xs text-red-200 transition-all">
                View Crisis Dashboard →
              </button>
            </div>
          </motion.div>
        )}

        {/* Normal Status Banner */}
        {currentCrisis === 'none' && !collapsed && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-lg"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-medium text-emerald-200">OPERATIONAL</span>
            </div>
          </motion.div>
        )}

        {/* Test Mode Indicator */}
        {isTestMode && !collapsed && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 p-3 bg-orange-950/20 border border-orange-900/30 rounded-lg"
          >
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-medium text-orange-200">TEST MODE</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-2">
        <nav className="space-y-1">
          {/* Group items by category */}
          {['main', 'monitoring', 'analytics', 'config'].map((category) => {
            const categoryItems = navigationItems.filter(item => item.category === category)
            if (categoryItems.length === 0) return null

            return (
              <div key={category}>
                {!collapsed && category !== 'main' && (
                  <div className="px-3 py-1 text-xs font-medium text-slate-500 uppercase tracking-wide">
                    {category}
                  </div>
                )}

                {categoryItems.map((item) => {
                  const Icon = item.icon
                  const isActive = activeItem === item.id

                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveItem(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-left group relative",
                        isActive
                          ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                          : "text-slate-400 hover:text-white hover:bg-slate-800/50",
                        collapsed && "justify-center px-2"
                      )}
                      title={collapsed ? `${item.label} (${item.shortcut})` : undefined}
                    >
                      <Icon className={cn(
                        "w-5 h-5 flex-shrink-0",
                        item.id === 'database' && currentCrisis === 'database' && "text-red-400 animate-pulse",
                        item.id === 'alerts' && totalAlerts > 0 && "text-red-400 animate-pulse",
                        item.id === 'metrics' && currentCrisis !== 'none' && "text-red-400",
                        item.id === 'revenue' && currentCrisis !== 'none' && "text-yellow-400"
                      )} />

                      {!collapsed && (
                        <>
                          <span className="font-medium truncate flex-1">{item.label}</span>
                          <div className="flex items-center gap-2">
                            {item.badge && (
                              <Badge
                                variant={getBadgeVariant(item)}
                                className="text-xs px-1.5 py-0.5"
                              >
                                {item.badge}
                              </Badge>
                            )}
                            <span className="text-xs text-slate-500 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                              {item.shortcut}
                            </span>
                          </div>
                        </>
                      )}

                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-r"
                          layoutId="activeIndicator"
                          initial={false}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </button>
                  )
                })}
              </div>
            )
          })}
        </nav>
      </div>

      {/* Quick Stats */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-700/50">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wide">
              Live Metrics
            </h3>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-xs text-slate-500 font-mono">LIVE</span>
            </div>
          </div>

          <div className="space-y-2">
            {quickStats.slice(0, 3).map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-xs text-slate-500">{stat.label}</span>
                <span className={cn("text-xs font-mono", getStatusColor(stat.status))}>
                  {mounted ? stat.value : '---'}
                </span>
              </div>
            ))}
          </div>



          {/* System Status Indicator */}
          <div className="mt-4 p-3 bg-slate-800/30 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className={cn(
                "w-2 h-2 rounded-full",
                currentCrisis === 'none' ? "bg-emerald-400 animate-pulse" : "bg-red-400 animate-pulse"
              )} />
              <span className="text-xs font-medium text-slate-300">
                {currentCrisis === 'none' ? 'System Status: Operational' : 'System Status: Incident'}
              </span>
            </div>
            <div className="text-xs text-slate-500">
              {!mounted ? 'Loading...' :
               currentCrisis === 'none'
                ? `${Math.round(metrics.activeShoppers / 1000)}K users • ${Math.round(metrics.ordersPerMinute)} orders/min`
                : `Impact: ${Math.round((2800 - metrics.revenuePerHour) / 60 * 1000) / 1000}K/min loss`
              }
            </div>
          </div>
        </div>
      )}

      {/* Help Button */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-700/50">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-3 text-slate-400 hover:text-white"
          >
            <HelpCircle className="w-4 h-4" />
            Help
          </Button>
        </div>
      )}
    </motion.div>
  )
}
