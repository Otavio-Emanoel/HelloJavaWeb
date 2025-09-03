"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trophy, X } from "lucide-react"
import type { Achievement } from "@/lib/gamification"

interface AchievementPopupProps {
  achievement: Achievement | null
  onClose: () => void
}

export function AchievementPopup({ achievement, onClose }: AchievementPopupProps) {
  useEffect(() => {
    if (achievement) {
      const timer = setTimeout(onClose, 5000)
      return () => clearTimeout(timer)
    }
  }, [achievement, onClose])

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            className="w-full max-w-md"
          >
            <Card className="border-2 border-accent bg-gradient-to-br from-accent/10 to-accent/5">
              <CardHeader className="text-center relative">
                <Button variant="ghost" size="sm" onClick={onClose} className="absolute right-2 top-2 w-8 h-8 p-0">
                  <X className="w-4 h-4" />
                </Button>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Trophy className="w-8 h-8" />
                </motion.div>

                <CardTitle className="text-2xl text-accent">Conquista Desbloqueada!</CardTitle>
              </CardHeader>

              <CardContent className="text-center space-y-4">
                <div className="text-4xl">{achievement.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                  <p className="text-muted-foreground">{achievement.description}</p>
                </div>

                <Button onClick={onClose} className="w-full">
                  Continuar
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
