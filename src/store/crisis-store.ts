import { create } from 'zustand'
import { CrisisStore, ShopFlowMetrics, Alert, DatabaseQuery, CrisisAction } from '@/lib/types'

const generateNormalMetrics = (): ShopFlowMetrics => ({
  apiResponseTime: 45 + Math.random() * 10,
  databaseHealth: 99.8 + Math.random() * 0.2,
  ordersPerMinute: 800 + Math.random() * 100,
  revenuePerHour: 2800 + Math.random() * 200,
  activeShoppers: 12000 + Math.random() * 1000,
  paymentSuccessRate: 94 + Math.random() * 2,
  connectionPoolUsage: 45 + Math.random() * 15,
  queryLatency: 15 + Math.random() * 10,
  errorRate: 0.1 + Math.random() * 0.2
})

const generateCrisisMetrics = (): ShopFlowMetrics => ({
  apiResponseTime: 8000 + Math.random() * 2000,
  databaseHealth: 30 + Math.random() * 20,
  ordersPerMinute: 50 + Math.random() * 30,
  revenuePerHour: 200 + Math.random() * 100,
  activeShoppers: 8000 + Math.random() * 500,
  paymentSuccessRate: 20 + Math.random() * 10,
  connectionPoolUsage: 180 + Math.random() * 15,
  queryLatency: 5000 + Math.random() * 3000,
  errorRate: 25 + Math.random() * 15
})

const generateSlowQueries = (): DatabaseQuery[] => [
  {
    id: '1',
    query: 'SELECT * FROM products WHERE category = ? AND in_stock = true ORDER BY popularity DESC',
    duration: 8200,
    status: 'slow',
    impact: 'critical'
  },
  {
    id: '2',
    query: 'SELECT u.*, o.* FROM users u JOIN orders o ON u.id = o.user_id WHERE o.status = "pending"',
    duration: 5100,
    status: 'slow',
    impact: 'high'
  },
  {
    id: '3',
    query: 'UPDATE inventory SET quantity = quantity - ? WHERE product_id = ?',
    duration: 3200,
    status: 'slow',
    impact: 'medium'
  },
  {
    id: '4',
    query: 'SELECT COUNT(*) FROM page_views WHERE timestamp > NOW() - INTERVAL 1 HOUR',
    duration: 1800,
    status: 'slow',
    impact: 'low'
  }
]

export const useCrisisStore = create<CrisisStore>((set, get) => ({
  // Initial state
  currentCrisis: 'none',
  metrics: generateNormalMetrics(),
  alerts: [],
  slowQueries: [],
  isSimulating: false,
  lastUpdated: new Date(),
  recoveryProgress: 0,
  investigationStep: 0,

  // Actions
  setCrisis: (crisis) => {
    set((state) => ({
      currentCrisis: crisis,
      crisisStartTime: crisis !== 'none' ? new Date() : undefined,
      metrics: crisis === 'database' ? generateCrisisMetrics() : generateNormalMetrics(),
      slowQueries: crisis === 'database' ? generateSlowQueries() : [],
      alerts: crisis === 'database' ? [
        {
          id: '1',
          type: 'database',
          severity: 'critical',
          title: 'Database Response Time Critical',
          description: 'Product catalog queries timing out, affecting user experience',
          timestamp: new Date(),
          resolved: false,
          impact: '$2.1K/minute revenue loss'
        },
        {
          id: '2',
          type: 'user',
          severity: 'high',
          title: 'High User Abandonment Rate',
          description: '40% of users cannot find products, 23% checkout failures',
          timestamp: new Date(),
          resolved: false,
          impact: '847 failed purchases in last 5 minutes'
        }
      ] : [],
      recoveryProgress: 0,
      investigationStep: crisis === 'database' ? 1 : 0
    }))
  },

  updateMetrics: (newMetrics) => {
    set((state) => ({
      metrics: { ...state.metrics, ...newMetrics },
      lastUpdated: new Date()
    }))
  },

  addAlert: (alert) => {
    set((state) => ({
      alerts: [
        ...state.alerts,
        {
          ...alert,
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date()
        }
      ]
    }))
  },

  resolveAlert: (alertId) => {
    set((state) => ({
      alerts: state.alerts.map(alert =>
        alert.id === alertId ? { ...alert, resolved: true } : alert
      )
    }))
  },

  simulateDatabaseCrisis: () => {
    set({ isSimulating: true })
    get().setCrisis('database')

    // Auto-resolve after 30 seconds for demo purposes
    setTimeout(() => {
      set({ isSimulating: false })
    }, 30000)
  },

  resolveCrisis: () => {
    const store = get()

    // Start recovery process
    set({ recoveryProgress: 10 })

    // Simulate gradual recovery
    const recoveryInterval = setInterval(() => {
      const currentProgress = get().recoveryProgress
      if (currentProgress >= 100) {
        clearInterval(recoveryInterval)
        get().setCrisis('none')
        return
      }

      const newProgress = Math.min(currentProgress + 20, 100)
      set({ recoveryProgress: newProgress })

      // Gradually improve metrics
      const currentMetrics = get().metrics
      const normalMetrics = generateNormalMetrics()
      const improvedMetrics = {
        apiResponseTime: currentMetrics.apiResponseTime - (currentMetrics.apiResponseTime - normalMetrics.apiResponseTime) * 0.3,
        databaseHealth: Math.min(currentMetrics.databaseHealth + 15, 100),
        ordersPerMinute: Math.min(currentMetrics.ordersPerMinute + 150, normalMetrics.ordersPerMinute),
        revenuePerHour: Math.min(currentMetrics.revenuePerHour + 500, normalMetrics.revenuePerHour),
        paymentSuccessRate: Math.min(currentMetrics.paymentSuccessRate + 15, normalMetrics.paymentSuccessRate),
        connectionPoolUsage: Math.max(currentMetrics.connectionPoolUsage - 30, normalMetrics.connectionPoolUsage),
        queryLatency: Math.max(currentMetrics.queryLatency - 1000, normalMetrics.queryLatency),
        errorRate: Math.max(currentMetrics.errorRate - 5, normalMetrics.errorRate)
      }

      get().updateMetrics(improvedMetrics)
    }, 1000)
  },

  executeAction: (action) => {
    // Simulate action execution
    get().addAlert({
      type: 'performance',
      severity: 'low',
      title: `Action Executed: ${action.label}`,
      description: `${action.description} - ${action.estimatedImpact}`,
      resolved: false
    })

    // Start recovery if it's a major action
    if (action.type === 'scaling' || action.type === 'immediate') {
      setTimeout(() => {
        get().resolveCrisis()
      }, action.executionTime * 1000)
    }
  },

  setRecoveryProgress: (progress) => {
    set({ recoveryProgress: progress })
  },

  nextInvestigationStep: () => {
    set((state) => ({
      investigationStep: Math.min(state.investigationStep + 1, 5)
    }))
  },

  setInvestigationStep: (step) => {
    set({ investigationStep: step })
  }
}))

// Auto-update metrics every 2 seconds
setInterval(() => {
  const store = useCrisisStore.getState()
  if (store.currentCrisis === 'none') {
    // Small random variations for normal metrics
    const currentMetrics = store.metrics
    const variations = {
      apiResponseTime: currentMetrics.apiResponseTime + (Math.random() - 0.5) * 5,
      ordersPerMinute: Math.max(currentMetrics.ordersPerMinute + (Math.random() - 0.5) * 20, 0),
      revenuePerHour: Math.max(currentMetrics.revenuePerHour + (Math.random() - 0.5) * 50, 0),
      activeShoppers: Math.max(currentMetrics.activeShoppers + (Math.random() - 0.5) * 100, 0)
    }
    store.updateMetrics(variations)
  }
}, 2000)
