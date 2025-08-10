'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCrisisStore } from '@/store/crisis-store'
import { NormalDashboard } from '@/components/dashboard/NormalDashboard'
import { DatabaseCrisis } from '@/components/crisis/DatabaseCrisis'
import { DemoControls } from '@/components/demo/DemoControls'
import { Sidebar } from '@/components/layout/Sidebar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { TestTube, Wifi, Shield } from 'lucide-react'

export default function Home() {
  const { currentCrisis } = useCrisisStore()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [isTestMode, setIsTestMode] = useState(false)

  // Apply crisis mode styling to body
  useEffect(() => {
    if (currentCrisis !== 'none') {
      document.body.classList.add('crisis-mode')
    } else {
      document.body.classList.remove('crisis-mode')
    }

    return () => {
      document.body.classList.remove('crisis-mode')
    }
  }, [currentCrisis])

  const containerVariants = {
    normal: {
      background: 'linear-gradient(135deg, hsl(222.2, 84%, 4.9%) 0%, hsl(217.2, 32.6%, 17.5%) 100%)'
    },
    crisis: {
      background: 'linear-gradient(135deg, hsl(0, 63%, 6%) 0%, hsl(0, 84%, 4%) 100%)'
    }
  }

  const contentVariants = {
    enter: {
      opacity: 0,
      y: 20,
      scale: 0.95
    },
    center: {
      opacity: 1,
      y: 0,
      scale: 1
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.95
    }
  }

  return (
    <motion.div
      className={`min-h-screen flex ${isTestMode ? 'relative' : ''}`}
      variants={containerVariants}
      animate={currentCrisis === 'none' ? 'normal' : 'crisis'}
      initial="normal"
    >
      {/* Test Mode Overlay Effect */}
      {isTestMode && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500/20 via-orange-400/40 to-orange-500/20 animate-pulse" />
        </div>
      )}
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        isTestMode={isTestMode}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header with Simple Toggle */}
        <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Left side - Platform Title */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-white">
                    WarRoom.ai Production Monitor
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    ShopFlow Crisis Response Platform
                  </p>
                </div>
              </div>

              {/* Right side - Simple Toggle */}
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium ${!isTestMode ? 'text-emerald-400' : 'text-slate-400'}`}>
                  Live
                </span>
                <Switch
                  checked={isTestMode}
                  onCheckedChange={setIsTestMode}
                  className="data-[state=checked]:bg-orange-600 data-[state=unchecked]:bg-emerald-600"
                />
                <span className={`text-sm font-medium ${isTestMode ? 'text-orange-400' : 'text-slate-400'}`}>
                  Test
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Dashboard Content */}
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto px-6 py-8">
            {/* Demo Controls - Only shown in Test Mode */}
            {isTestMode && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mb-6"
              >
                <DemoControls />
              </motion.div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentCrisis}
                variants={contentVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                {currentCrisis === 'none' ? (
                  <NormalDashboard />
                ) : (
                  <DatabaseCrisis />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Footer */}
        <motion.footer
          className="border-t border-border bg-background/95 backdrop-blur mt-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-sm text-muted-foreground font-mono">
                  WarRoom.ai - Just-in-Time Crisis Response Platform
                </div>
                <div className="flex items-center gap-3">
                  {/* System Status */}
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      currentCrisis === 'none' ? 'bg-emerald-400' : 'bg-red-400'
                    } animate-pulse`} />
                    <span className="text-xs font-mono">
                      {currentCrisis === 'none' ? 'NORMAL_MODE' : 'CRISIS_MODE'}
                    </span>
                  </div>

                  {/* Environment Mode */}
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      isTestMode ? 'bg-orange-400' : 'bg-blue-400'
                    }`} />
                    <span className="text-xs font-mono">
                      {isTestMode ? 'TEST_ENV' : 'LIVE_ENV'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-muted-foreground font-mono">
                {isTestMode
                  ? 'Simulated environment for testing crisis response'
                  : currentCrisis === 'none'
                    ? 'Monitoring ShopFlow production environment'
                    : 'Database incident response active'
                }
              </div>
            </div>
          </div>
        </motion.footer>
      </div>
    </motion.div>
  )
}
