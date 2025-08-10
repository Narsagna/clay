'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCrisisStore } from '@/store/crisis-store'
import {
  AlertTriangle,
  Search,
  Database,
  Clock,
  Zap,
  CheckCircle,
  ArrowRight,
  TrendingDown,
  Users,
  DollarSign,
  Activity,
  Lightbulb,
  Settings,
  Wrench,
  ChevronDown,
  Brain,
  Loader2
} from 'lucide-react'

type InvestigationStep = 'initial' | 'investigating' | 'problem-found' | 'root-cause' | 'solution'

// Typewriter effect component
const TypewriterText = ({ text, className = "", onComplete }: { text: string, className?: string, onComplete?: () => void }) => {
  const [displayText, setDisplayText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (isComplete) return

    let i = 0
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.slice(0, i + 1))
        i++
      } else {
        setIsComplete(true)
        clearInterval(timer)
        onComplete?.()
      }
    }, 25) // Adjust speed here

    return () => clearInterval(timer)
  }, [text, isComplete, onComplete])

  return <span className={className}>{displayText}</span>
}

// AI Thinking component
const AIThinking = ({ message }: { message: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="flex items-center gap-3 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg mb-4"
  >
    <div className="flex items-center gap-2">
      <Brain className="w-5 h-5 text-blue-400" />
      <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
    </div>
    <div className="flex items-center gap-1">
      <TypewriterText text={message} className="text-sm text-blue-300" />
      <motion.div
        className="flex gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="w-1 h-1 bg-blue-400 rounded-full"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
        />
        <motion.div
          className="w-1 h-1 bg-blue-400 rounded-full"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
        />
        <motion.div
          className="w-1 h-1 bg-blue-400 rounded-full"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
        />
      </motion.div>
    </div>
  </motion.div>
)

export function DatabaseCrisis() {
  const { metrics, resolveCrisis } = useCrisisStore()
  const [completedSteps, setCompletedSteps] = useState<InvestigationStep[]>(['initial'])
  const [aiThinking, setAiThinking] = useState<string | null>(null)
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({})

  const revenueImpact = Math.round((2800 - metrics.revenuePerHour) / 60 * 1000) / 1000

  const stepVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const proceedToStep = async (step: InvestigationStep) => {
    if (completedSteps.includes(step) || step === 'initial') return

    // AI thinking messages for each step
    const thinkingMessages: Record<Exclude<InvestigationStep, 'initial'>, string> = {
      'investigating': 'Analyzing system telemetry and identifying potential bottlenecks...',
      'problem-found': 'Cross-referencing query patterns with performance metrics...',
      'root-cause': 'Constructing timeline and identifying cascade failure points...',
      'solution': 'Generating recovery strategy based on similar incident patterns...'
    }

    setAiThinking(thinkingMessages[step as Exclude<InvestigationStep, 'initial'>])

    // Simulate AI processing time
    const processingTime: Record<Exclude<InvestigationStep, 'initial'>, number> = {
      'investigating': 2800,
      'problem-found': 3600,
      'root-cause': 4200,
      'solution': 3100
    }

    await new Promise(resolve => setTimeout(resolve, processingTime[step as Exclude<InvestigationStep, 'initial'>]))

    setAiThinking(null)
    setCompletedSteps([...completedSteps, step])
  }

  const isStepVisible = (step: InvestigationStep) => {
    return completedSteps.includes(step)
  }

  const renderInitialCrisis = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="mb-8"
    >
      <Card className="p-6 bg-red-950/20 border-red-900/50 relative overflow-hidden">
        {/* Animated background pulse */}
        <motion.div
          className="absolute inset-0 bg-red-500/5"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <div className="relative">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-400 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <motion.div
                className="flex items-center gap-2 mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-lg font-bold text-red-400">
                  <TypewriterText text="DATABASE CRISIS DETECTED" />
                </h2>
                <Badge variant="destructive" className="text-xs">ACTIVE</Badge>
              </motion.div>

              <motion.p
                className="text-sm text-slate-300 mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <TypewriterText text="ShopFlow experiencing severe performance issues" />
              </motion.p>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8, staggerChildren: 0.15 }}
              >
                {[
                  { icon: Clock, label: "API Response Time", value: `${Math.round(metrics.apiResponseTime).toLocaleString()}ms`, prev: "45ms", color: "red" },
                  { icon: TrendingDown, label: "Orders Processing", value: `${Math.round(metrics.ordersPerMinute)}/min`, prev: "847/min", color: "orange" },
                  { icon: DollarSign, label: "Revenue Impact", value: `$${revenueImpact}K/min`, prev: "loss", color: "yellow" }
                ].map((metric, index) => (
                  <motion.div
                    key={index}
                    className={`p-4 bg-${metric.color}-950/30 border border-${metric.color}-900/50 rounded-lg`}
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { opacity: 1, scale: 1 }
                    }}
                  >
                    <div className={`flex items-center gap-2 text-${metric.color}-300 mb-1`}>
                      <metric.icon className="w-4 h-4" />
                      <span className="text-xs font-medium">{metric.label}</span>
                    </div>
                    <div className="text-xl font-bold text-white truncate">
                      <TypewriterText text={metric.value} />
                    </div>
                    <div className={`text-xs text-${metric.color}-300`}>
                      <TypewriterText text={`(was ${metric.prev})`} />
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {!isStepVisible('investigating') && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.5 }}
                >
                  <Button
                    onClick={() => proceedToStep('investigating')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white"
                  >
                    <Search className="w-4 h-4 mr-2" />
                    Investigate Issue
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )

  const renderInvestigating = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="mb-8"
    >
      <Card className="p-6 bg-slate-800/50 border-slate-700">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Search className="w-6 h-6 text-blue-400 animate-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg font-bold text-white">
                <TypewriterText text="INVESTIGATING" />
              </h3>
              <Badge className="text-xs bg-blue-600">IN PROGRESS</Badge>
            </div>

            <motion.div
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h4 className="text-sm font-medium text-white mb-3">
                <TypewriterText text="Quick Diagnostics:" />
              </h4>
              <motion.div
                className="space-y-2 font-mono text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, staggerChildren: 0.3 }}
              >
                {[
                  { label: "Database Health", value: `${metrics.databaseHealth.toFixed(0)}% (CRITICAL)`, prefix: "├──" },
                  { label: "Connection Pool", value: `${Math.round(metrics.connectionPoolUsage)}/200 (FULL)`, prefix: "├──" },
                  { label: "Active Queries", value: "1,847 waiting", prefix: "├──" },
                  { label: "Error Rate", value: `${metrics.errorRate.toFixed(0)}%`, prefix: "└──" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 }
                    }}
                  >
                    <span className="text-slate-400">{item.prefix}</span>
                    <span className="text-slate-300 truncate">
                      <TypewriterText text={`${item.label}:`} />
                    </span>
                    <Badge variant="destructive" className="text-xs ml-auto">
                      <TypewriterText text={item.value} />
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {!isStepVisible('problem-found') && (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2 }}
              >
                <Button
                  onClick={() => proceedToStep('problem-found')}
                  variant="outline"
                  size="sm"
                  className="h-auto p-3 flex flex-col items-center gap-2 border-slate-600 hover:border-yellow-500"
                >
                  <Activity className="w-5 h-5 text-yellow-400" />
                  <span className="text-xs">Check Slow Queries</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-auto p-3 flex flex-col items-center gap-2 border-slate-600 opacity-50"
                  disabled
                >
                  <Database className="w-5 h-5 text-blue-400" />
                  <span className="text-xs">Connection Pool</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-auto p-3 flex flex-col items-center gap-2 border-slate-600 opacity-50"
                  disabled
                >
                  <Users className="w-5 h-5 text-purple-400" />
                  <span className="text-xs">Traffic Patterns</span>
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )

  const renderProblemFound = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="mb-8"
    >
      <Card className="p-6 bg-yellow-950/20 border-yellow-900/50">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Activity className="w-6 h-6 text-yellow-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg font-bold text-white">
                <TypewriterText text="SLOW QUERY DETECTED" />
              </h3>
              <Badge className="text-xs bg-yellow-600">FOUND</Badge>
            </div>

            <motion.div
              className="mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h4 className="text-sm font-medium text-yellow-300 mb-2">
                <TypewriterText text="Problem Query:" />
              </h4>
              <motion.div
                className="p-3 bg-slate-900/70 rounded border border-slate-700 overflow-hidden"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
              >
                <code className="text-sm font-mono text-white break-all">
                  <TypewriterText text="SELECT * FROM products WHERE name LIKE '%phone%'" />
                </code>
              </motion.div>
            </motion.div>

            <motion.div
              className="mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, staggerChildren: 0.2 }}
            >
              <motion.div className="grid grid-cols-2 gap-4 font-mono text-sm">
                {[
                  { label: "Execution", value: "8.2s" },
                  { label: "Table Scan", value: "2.4M products" },
                  { label: "Missing Index", value: "products.name" },
                  { label: "Blocking", value: "847 queries" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2"
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                  >
                    <span className="text-slate-400">
                      <TypewriterText text={`${item.label}:`} />
                    </span>
                    <Badge variant="destructive" className="text-xs">
                      <TypewriterText text={item.value} />
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {!isStepVisible('root-cause') && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.0 }}
              >
                <Button
                  onClick={() => proceedToStep('root-cause')}
                  className="bg-yellow-600 hover:bg-yellow-700 text-white"
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Why Is This Happening?
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )

  const renderRootCause = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="mb-8"
    >
      <Card className="p-6 bg-emerald-950/20 border-emerald-900/50">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg font-bold text-white">
                <TypewriterText text="ROOT CAUSE IDENTIFIED" />
              </h3>
              <Badge className="text-xs bg-emerald-600">ANALYZED</Badge>
            </div>

            <motion.div
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h4 className="text-sm font-medium text-emerald-300 mb-3">
                <TypewriterText text="The Perfect Storm:" />
              </h4>
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, staggerChildren: 0.22 }}
              >
                {[
                  "Black Friday flash sale started at 7:25 PM",
                  "Traffic spiked 300% (viral social media sharing)",
                  "Product search query has no index on 'name' field",
                  "Each search takes 8+ seconds, exhausting connections",
                  "Cascade effect: checkout also failing"
                ].map((event, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-2 text-sm"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 }
                    }}
                  >
                    <span className="text-emerald-400 font-bold">{index + 1}.</span>
                    <span className="text-slate-300">
                      <TypewriterText text={event} />
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="mb-6 border-t border-emerald-900/50 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              <h4 className="text-sm font-medium text-emerald-300 mb-3">
                <TypewriterText text="Timeline:" />
              </h4>
              <motion.div
                className="space-y-2 font-mono text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.8, staggerChildren: 0.17 }}
              >
                {[
                  { time: "7:25 PM", event: "Flash sale begins", color: "text-emerald-400" },
                  { time: "7:27 PM", event: "Social media viral sharing", color: "text-yellow-400" },
                  { time: "7:30 PM", event: "Database connections maxed out", color: "text-orange-400" },
                  { time: "7:32 PM", event: "Query timeouts cascade", color: "text-red-400" },
                  { time: "7:35 PM", event: "Full system degradation", color: "text-red-500" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3"
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 }
                    }}
                  >
                    <span className={`${item.color} font-bold text-xs min-w-[60px]`}>
                      <TypewriterText text={`${item.time}:`} />
                    </span>
                    <span className="text-slate-300 text-xs">
                      <TypewriterText text={item.event} />
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {!isStepVisible('solution') && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5 }}
              >
                <Button
                  onClick={() => proceedToStep('solution')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  <Wrench className="w-4 h-4 mr-2" />
                  How Do We Fix This?
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )

  const renderSolution = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="mb-8"
    >
      <Card className="p-6 bg-blue-950/20 border-blue-900/50">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Settings className="w-6 h-6 text-blue-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg font-bold text-white">
                <TypewriterText text="SOLUTION STRATEGY" />
              </h3>
              <Badge className="text-xs bg-blue-600">READY</Badge>
            </div>

            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, staggerChildren: 0.3 }}
            >
              <motion.div
                className="p-4 bg-blue-950/30 border border-blue-900/50 rounded-lg"
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1 }
                }}
              >
                <h4 className="text-sm font-medium text-blue-300 mb-3">
                  <TypewriterText text="Immediate Actions (0-5 min):" />
                </h4>
                <div className="space-y-2 font-mono text-xs">
                  {[
                    { action: "Kill long-running queries", result: "→ Free connections" },
                    { action: "Scale connection pool", result: "→ Handle more requests" },
                    { action: "Enable search cache", result: "→ Reduce database load" }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.5 + index * 0.25 }}
                    >
                      <span className="text-slate-400">{index === 2 ? '└──' : '├──'}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-slate-300 truncate">
                          <TypewriterText text={item.action} />
                        </div>
                        <div className="text-blue-400 text-xs">
                          <TypewriterText text={item.result} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="p-4 bg-purple-950/30 border border-purple-900/50 rounded-lg"
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1 }
                }}
              >
                <h4 className="text-sm font-medium text-purple-300 mb-3">
                  <TypewriterText text="Long-term Fix (10-15 min):" />
                </h4>
                <div className="space-y-2 font-mono text-xs">
                  <motion.div
                    className="flex items-start gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.0 }}
                  >
                    <span className="text-slate-400">└──</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-slate-300 truncate">
                        <TypewriterText text="Add database index" />
                      </div>
                      <div className="text-purple-400 text-xs">
                        <TypewriterText text="→ 8.2s → 45ms search time" />
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="p-4 bg-emerald-950/30 border border-emerald-900/50 rounded-lg mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5 }}
            >
              <h4 className="text-sm font-medium text-emerald-300 mb-3">
                <TypewriterText text="Expected Recovery Timeline:" />
              </h4>
              <motion.div
                className="space-y-2 font-mono text-xs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.8, staggerChildren: 0.17 }}
              >
                {[
                  { time: "2 minutes", desc: "Partial service restoration" },
                  { time: "5 minutes", desc: "80% functionality restored" },
                  { time: "15 minutes", desc: "Full performance recovery" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { opacity: 1, x: 0 }
                    }}
                  >
                    <span className="text-slate-400">{index === 2 ? '└──' : '├──'}</span>
                    <span className="text-emerald-400 font-bold min-w-[70px]">
                      <TypewriterText text={`${item.time}:`} />
                    </span>
                    <span className="text-slate-300 text-xs">
                      <TypewriterText text={item.desc} />
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>


          </div>
        </div>
      </Card>
    </motion.div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-red-400" />
          </div>
          <h1 className="text-xl font-bold">Crisis Response Dashboard</h1>
        </div>
        <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
        <span className="text-sm text-red-400 font-mono">INCIDENT_ACTIVE</span>
      </div>

      <div className="max-w-4xl">
        {/* AI Thinking Indicator */}
        <AnimatePresence>
          {aiThinking && <AIThinking message={aiThinking} />}
        </AnimatePresence>

        {/* Initial Crisis */}
        {renderInitialCrisis()}

        {/* Investigation */}
        {isStepVisible('investigating') && renderInvestigating()}

        {/* Problem Found */}
        {isStepVisible('problem-found') && renderProblemFound()}

        {/* Root Cause */}
        {isStepVisible('root-cause') && renderRootCause()}

        {/* Solution */}
        {isStepVisible('solution') && renderSolution()}
      </div>
    </div>
  )
}
