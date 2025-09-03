"use client"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { User, MessageCircle, Trophy, Settings, Flame } from "lucide-react"
import { calculateLevel, getXpForNextLevel } from "@/lib/gamification"
import Link from "next/link"

interface HeaderProps {
  user: {
    name: string
    level: number
    xp: number
    totalXp: number
    currentStreak?: number
  }
}

export function Header({ user }: HeaderProps) {
  const currentLevel = calculateLevel(user.totalXp)
  const xpForCurrentLevel = currentLevel > 1 ? getXpForNextLevel(currentLevel - 1) : 0
  const xpForNextLevel = getXpForNextLevel(currentLevel)
  const currentLevelXp = user.totalXp - xpForCurrentLevel
  const xpNeededForNext = xpForNextLevel - xpForCurrentLevel
  const progressPercentage = (currentLevelXp / xpNeededForNext) * 100

  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link href="/">
              <h1 className="text-2xl font-bold text-primary cursor-pointer hover:opacity-80 transition-opacity">
                Hello<span className="text-accent">Java</span>
              </h1>
            </Link>

            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-accent" />
                <Badge variant="secondary" className="font-semibold">
                  Nível {currentLevel}
                </Badge>
              </div>

              <div className="flex items-center space-x-2 min-w-[200px]">
                <Progress value={progressPercentage} className="flex-1" />
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  {currentLevelXp}/{xpNeededForNext} XP
                </span>
              </div>

              {user.currentStreak && user.currentStreak > 0 && (
                <div className="flex items-center space-x-1">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-500">{user.currentStreak}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              IA Chat
            </Button>

            <Link href="/profile">
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4 mr-2" />
                Perfil
              </Button>
            </Link>

            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="md:hidden mt-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Trophy className="w-4 h-4 text-accent" />
              <Badge variant="secondary" className="font-semibold">
                Nível {currentLevel}
              </Badge>
              {user.currentStreak && user.currentStreak > 0 && (
                <div className="flex items-center space-x-1">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-500">{user.currentStreak}</span>
                </div>
              )}
            </div>
            <span className="text-sm text-muted-foreground">
              {currentLevelXp}/{xpNeededForNext} XP
            </span>
          </div>
          <Progress value={progressPercentage} />
        </div>
      </div>
    </header>
  )
}
