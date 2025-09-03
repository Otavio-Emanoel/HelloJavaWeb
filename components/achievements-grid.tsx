"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lock } from "lucide-react"
import type { Achievement } from "@/lib/gamification"

interface AchievementsGridProps {
  achievements: Achievement[]
}

export function AchievementsGrid({ achievements }: AchievementsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {achievements.map((achievement) => (
        <Card
          key={achievement.id}
          className={`transition-all ${
            achievement.unlocked ? "border-accent bg-accent/5 hover:bg-accent/10" : "opacity-60 hover:opacity-80"
          }`}
        >
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <div className={`text-2xl ${achievement.unlocked ? "" : "grayscale"}`}>
                {achievement.unlocked ? achievement.icon : <Lock className="w-6 h-6 text-muted-foreground" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className={`font-semibold ${achievement.unlocked ? "text-foreground" : "text-muted-foreground"}`}>
                    {achievement.title}
                  </h3>
                  {achievement.unlocked && (
                    <Badge variant="secondary" className="text-xs">
                      Desbloqueada
                    </Badge>
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>

                {achievement.unlocked && achievement.unlockedAt && (
                  <p className="text-xs text-muted-foreground">
                    Desbloqueada em {achievement.unlockedAt.toLocaleDateString("pt-BR")}
                  </p>
                )}

                {!achievement.unlocked && (
                  <div className="text-xs text-muted-foreground">
                    {achievement.requirement.type === "lessons_completed" &&
                      `Complete ${achievement.requirement.target} lições`}
                    {achievement.requirement.type === "streak_days" &&
                      `Mantenha ${achievement.requirement.target} dias de sequência`}
                    {achievement.requirement.type === "xp_earned" && `Ganhe ${achievement.requirement.target} XP`}
                    {achievement.requirement.type === "exercises_correct" &&
                      `Acerte ${achievement.requirement.target} exercícios seguidos`}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
