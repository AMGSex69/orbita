"use client"

import { motion } from "framer-motion"
import { Target, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface CircularProgressProps {
  progress: number // 0-100
  size?: number
  strokeWidth?: number
  title?: string
  subtitle?: string
  target?: number
  current?: number
}

export function CircularProgress({
  progress,
  size = 120,
  strokeWidth = 8,
  title = "Monthly Goal",
  subtitle = "Progress",
  target = 125000,
  current = 85430,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <Card className="glassmorphic shadow-space hover:shadow-lg transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div>
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        </div>
        <div className="p-2 bg-primary/10 rounded-lg">
          <Target className="h-4 w-4 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <div className="relative">
          <svg width={size} height={size} className="transform -rotate-90">
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="currentColor"
              strokeWidth={strokeWidth}
              fill="transparent"
              className="text-muted/20"
            />

            {/* Progress circle */}
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="url(#progressGradient)"
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />

            {/* Gradient definition */}
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3A0CA3" />
                <stop offset="50%" stopColor="#4361EE" />
                <stop offset="100%" stopColor="#4CC9F0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-center"
            >
              <div className="text-2xl font-bold text-foreground">{Math.round(progress)}%</div>
              <div className="text-xs text-muted-foreground">complete</div>
            </motion.div>
          </div>
        </div>

        {/* Progress details */}
        <div className="w-full space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Current:</span>
            <span className="font-medium text-foreground">{current.toLocaleString("ru-RU")} ₽</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Target:</span>
            <span className="font-medium text-foreground">{target.toLocaleString("ru-RU")} ₽</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Remaining:</span>
            <span className="font-medium text-primary">{(target - current).toLocaleString("ru-RU")} ₽</span>
          </div>
        </div>

        {/* Achievement indicator */}
        {progress >= 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 text-sm text-primary font-medium"
          >
            <TrendingUp className="h-4 w-4" />
            Goal Achieved!
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
