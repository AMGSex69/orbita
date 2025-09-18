"use client"

import type React from "react"

import { motion } from "framer-motion"
import type { User } from "@supabase/supabase-js"

interface DashboardClientProps {
  children: React.ReactNode
  user: User
}

export function DashboardClient({ children, user }: DashboardClientProps) {
  return (
    <div className="min-h-screen bg-background">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {children}
      </motion.div>
    </div>
  )
}
