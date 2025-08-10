export interface ShopFlowMetrics {
  apiResponseTime: number        // ms
  databaseHealth: number         // percentage
  ordersPerMinute: number        // current order rate
  revenuePerHour: number         // current revenue rate in dollars
  activeShoppers: number         // concurrent users
  paymentSuccessRate: number     // percentage
  connectionPoolUsage: number    // database connections used
  queryLatency: number          // average query time in ms
  errorRate: number             // percentage of failed requests
}

export interface DatabaseQuery {
  id: string
  query: string
  duration: number
  status: 'slow' | 'normal' | 'failed'
  impact: 'low' | 'medium' | 'high' | 'critical'
}

export interface Alert {
  id: string
  type: 'database' | 'performance' | 'revenue' | 'user'
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  description: string
  timestamp: Date
  resolved: boolean
  impact?: string
}

export interface CrisisAction {
  id: string
  label: string
  description: string
  type: 'immediate' | 'scaling' | 'optimization' | 'recovery'
  estimatedImpact: string
  riskLevel: 'low' | 'medium' | 'high'
  executionTime: number // seconds
}

export interface CrisisState {
  currentCrisis: 'none' | 'database'
  metrics: ShopFlowMetrics
  alerts: Alert[]
  slowQueries: DatabaseQuery[]
  isSimulating: boolean
  lastUpdated: Date
  crisisStartTime?: Date
  recoveryProgress: number // 0-100
  investigationStep: number // 0-5 for progressive disclosure
}

export interface CrisisStore extends CrisisState {
  // Actions
  setCrisis: (crisis: 'none' | 'database') => void
  updateMetrics: (metrics: Partial<ShopFlowMetrics>) => void
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp'>) => void
  resolveAlert: (alertId: string) => void
  simulateDatabaseCrisis: () => void
  resolveCrisis: () => void
  executeAction: (action: CrisisAction) => void
  setRecoveryProgress: (progress: number) => void
  nextInvestigationStep: () => void
  setInvestigationStep: (step: number) => void
}

export interface MetricConfig {
  key: keyof ShopFlowMetrics
  label: string
  unit: string
  format: (value: number) => string
  threshold: {
    good: number
    warning: number
    critical: number
  }
}

export interface ChartDataPoint {
  timestamp: string
  value: number
  status: 'normal' | 'warning' | 'critical'
}
