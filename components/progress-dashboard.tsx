"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Trophy, Flame, Target, Zap, Calendar } from "lucide-react"
import type { UserStats } from "@/lib/gamification"

interface ProgressDashboardProps {
  stats: UserStats
}

export function ProgressDashboard({ stats }: ProgressDashboardProps) {
  const progressToNextLevel =
    ((stats.totalXp - (stats.currentLevel > 1 ? stats.xpForNextLevel : 0)) /
      (stats.xpForNextLevel - (stats.currentLevel > 1 ? stats.xpForNextLevel : 0))) *
    100

  const unlockedAchievements = stats.achievements.filter((a) => a.unlocked)
  const accuracy = stats.exercisesCompleted > 0 ? (stats.correctAnswers / stats.exercisesCompleted) * 100 : 0

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {/* Level Progress */}
      <Card className="col-span-full md:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-accent" />
            <span>Progresso do Nível</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-lg px-3 py-1">
                Nível {stats.currentLevel}
              </Badge>
              <span className="text-sm text-muted-foreground">{stats.totalXp} XP total</span>
            </div>
            <span className="text-sm text-muted-foreground">
              {stats.xpForNextLevel - stats.totalXp} XP para o próximo nível
            </span>
          </div>
          <Progress value={progressToNextLevel} className="h-3" />
        </CardContent>
      </Card>

      {/* Current Streak */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-base">
            <Flame className="w-4 h-4 text-orange-500" />
            <span>Sequência</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-orange-500">{stats.currentStreak} dias</div>
          <p className="text-xs text-muted-foreground mt-1">Recorde: {stats.longestStreak} dias</p>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-base">
            <Trophy className="w-4 h-4 text-accent" />
            <span>Conquistas</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-accent">{unlockedAchievements.length}</div>
          <p className="text-xs text-muted-foreground mt-1">de {stats.achievements.length} desbloqueadas</p>
        </CardContent>
      </Card>

      {/* Lessons Completed */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-base">
            <Target className="w-4 h-4 text-primary" />
            <span>Lições</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{stats.lessonsCompleted}</div>
          <p className="text-xs text-muted-foreground mt-1">{accuracy.toFixed(0)}% de precisão</p>
        </CardContent>
      </Card>

      {/* Weekly Challenge */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-base">
            <Calendar className="w-4 h-4 text-purple-500" />
            <span>Desafio Semanal</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm font-medium mb-2">Complete 5 lições esta semana</div>
          <Progress value={(stats.lessonsCompleted % 5) * 20} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">{Math.min(stats.lessonsCompleted % 5, 5)}/5 completas</p>
        </CardContent>
      </Card>
    </div>
  )
}
