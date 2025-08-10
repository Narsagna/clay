'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { useCrisisStore } from '@/store/crisis-store'
import { AlertTriangle, Shield, Play, Square, RotateCcw } from 'lucide-react'

export function DemoControls() {
  const {
    currentCrisis,
    isSimulating,
    simulateDatabaseCrisis,
    setCrisis,
    recoveryProgress
  } = useCrisisStore()

  const [autoDemo, setAutoDemo] = useState(false)
  const [demoTimer, setDemoTimer] = useState<NodeJS.Timeout | null>(null)

  const startAutoDemo = () => {
    setAutoDemo(true)
    const timer = setInterval(() => {
      const currentState = useCrisisStore.getState().currentCrisis
      if (currentState === 'none') {
        simulateDatabaseCrisis()
      } else {
        setCrisis('none')
      }
    }, 15000) // Switch every 15 seconds
    setDemoTimer(timer)
  }

  const stopAutoDemo = () => {
    setAutoDemo(false)
    if (demoTimer) {
      clearInterval(demoTimer)
      setDemoTimer(null)
    }
  }

  const resetToNormal = () => {
    stopAutoDemo()
    setCrisis('none')
  }

  useEffect(() => {
    return () => {
      if (demoTimer) {
        clearInterval(demoTimer)
      }
    }
  }, [demoTimer])

  return (
    <Card className="p-4 border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold">Demo Controls</h3>
          <Badge
            variant={currentCrisis === 'none' ? 'default' : 'destructive'}
            className="font-mono"
          >
            {currentCrisis === 'none' ? (
              <>
                <Shield className="w-3 h-3 mr-1" />
                NORMAL
              </>
            ) : (
              <>
                <AlertTriangle className="w-3 h-3 mr-1" />
                CRISIS
              </>
            )}
          </Badge>
        </div>

        {currentCrisis !== 'none' && recoveryProgress > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Recovery:</span>
            <Badge variant="outline" className="font-mono">
              {recoveryProgress}%
            </Badge>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Button
          onClick={simulateDatabaseCrisis}
          disabled={currentCrisis !== 'none' || isSimulating}
          variant="destructive"
          size="sm"
          className="font-mono"
        >
          <AlertTriangle className="w-4 h-4 mr-2" />
          Trigger Crisis
        </Button>

        <Button
          onClick={resetToNormal}
          disabled={currentCrisis === 'none'}
          variant="outline"
          size="sm"
          className="font-mono"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset Normal
        </Button>

        {!autoDemo ? (
          <Button
            onClick={startAutoDemo}
            variant="secondary"
            size="sm"
            className="font-mono"
          >
            <Play className="w-4 h-4 mr-2" />
            Auto Demo
          </Button>
        ) : (
          <Button
            onClick={stopAutoDemo}
            variant="secondary"
            size="sm"
            className="font-mono"
          >
            <Square className="w-4 h-4 mr-2" />
            Stop Auto
          </Button>
        )}

        <div className="flex items-center justify-center">
          {isSimulating && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-xs text-muted-foreground font-mono">SIMULATING</span>
            </div>
          )}
        </div>
      </div>

      {autoDemo && (
        <div className="mt-3 p-2 bg-muted rounded text-xs text-muted-foreground font-mono">
          Auto-demo running: Switching between normal and crisis every 15 seconds
        </div>
      )}
    </Card>
  )
}
