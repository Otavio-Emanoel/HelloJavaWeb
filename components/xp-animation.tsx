"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Zap } from "lucide-react"

interface XpAnimationProps {
  xpGained: number
  show: boolean
  onComplete: () => void
}

export function XpAnimation({ xpGained, show, onComplete }: XpAnimationProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onComplete, 2000)
      return () => clearTimeout(timer)
    }
  }, [show, onComplete])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [0.8, 1.2, 1] }}
            transition={{ duration: 0.6, times: [0, 0.6, 1] }}
            className="bg-accent text-accent-foreground px-6 py-4 rounded-full shadow-lg flex items-center space-x-2"
          >
            <Zap className="w-6 h-6" />
            <span className="text-xl font-bold">+{xpGained} XP</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
