"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Trophy, Zap, MessageCircle, Star } from "lucide-react"
import { ProfileSetupModal } from "@/components/profile-setup-modal"
import { Header } from "@/components/header"
import { ProgressDashboard } from "@/components/progress-dashboard"
import { AchievementsGrid } from "@/components/achievements-grid"
import { XpAnimation } from "@/components/xp-animation"
import { AchievementPopup } from "@/components/achievement-popup"
import Link from "next/link"
import { DEFAULT_ACHIEVEMENTS, checkAchievements, calculateLevel, getXpForNextLevel } from "@/lib/gamification"
import type { UserStats, Achievement } from "@/lib/gamification"

export default function HomePage() {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [user, setUser] = useState<UserStats | null>(null)
  const [showXpAnimation, setShowXpAnimation] = useState(false)
  const [xpGained, setXpGained] = useState(0)
  const [newAchievement, setNewAchievement] = useState<Achievement | null>(null)

  const handleProfileComplete = (userData: {
    name: string
    avatar: string
    gender: string
    age: string
    level: number
    xp: number
    totalXp: number
  }) => {
    const userStats: UserStats = {
      totalXp: userData.totalXp,
      currentLevel: calculateLevel(userData.totalXp),
      xpForNextLevel: getXpForNextLevel(calculateLevel(userData.totalXp)),
      lessonsCompleted: 0,
      currentStreak: 0,
      longestStreak: 0,
      exercisesCompleted: 0,
      correctAnswers: 0,
      achievements: [...DEFAULT_ACHIEVEMENTS],
      lastLoginDate: new Date(),
    }

    // Check for new achievements
    const newAchievements = checkAchievements(userStats)
    if (newAchievements.length > 0) {
      setNewAchievement(newAchievements[0])
    }

    setUser(userStats)
    setIsProfileModalOpen(false)

    localStorage.setItem(
      "helloJavaProfile",
      JSON.stringify({
        name: userData.name,
        avatar: userData.avatar,
        gender: userData.gender,
        age: userData.age,
        stats: userStats,
      }),
    )
  }

  const handleLessonComplete = (xp: number) => {
    if (user) {
      setXpGained(xp)
      setShowXpAnimation(true)

      const updatedUser = {
        ...user,
        totalXp: user.totalXp + xp,
        lessonsCompleted: user.lessonsCompleted + 1,
        currentLevel: calculateLevel(user.totalXp + xp),
        xpForNextLevel: getXpForNextLevel(calculateLevel(user.totalXp + xp)),
      }

      const newAchievements = checkAchievements(updatedUser)
      if (newAchievements.length > 0) {
        setNewAchievement(newAchievements[0])
      }

      setUser(updatedUser)
    }
  }

  const lessons = [
    {
      id: 1,
      title: "Introdução ao Java",
      description: "Aprenda os conceitos básicos da linguagem Java",
      level: "Iniciante",
      xp: 50,
      completed: user ? true : false,
      locked: false,
    },
    {
      id: 2,
      title: "Variáveis e Tipos",
      description: "Entenda como declarar e usar variáveis em Java",
      level: "Iniciante",
      xp: 75,
      completed: false,
      locked: !user,
    },
    {
      id: 3,
      title: "Estruturas de Controle",
      description: "Domine if, else, loops e switch statements",
      level: "Iniciante",
      xp: 100,
      completed: false,
      locked: !user,
    },
    {
      id: 4,
      title: "Orientação a Objetos",
      description: "Classes, objetos, herança e polimorfismo",
      level: "Intermediário",
      xp: 150,
      completed: false,
      locked: !user,
    },
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-card to-muted">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-6xl font-bold text-primary mb-4 text-balance">
                Hello<span className="text-accent">Java</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Aprenda programação Java de forma divertida e gamificada, como no Duolingo!
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <BookOpen className="w-12 h-12 text-primary mx-auto mb-2" />
                  <CardTitle>Lições Interativas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Exercícios práticos com múltipla escolha, código para completar e muito mais
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-accent/50 transition-colors">
                <CardHeader>
                  <Trophy className="w-12 h-12 text-accent mx-auto mb-2" />
                  <CardTitle>Sistema de XP</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Ganhe pontos de experiência, suba de nível e desbloqueie recompensas
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <MessageCircle className="w-12 h-12 text-primary mx-auto mb-2" />
                  <CardTitle>IA Assistente</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Chat com IA para tirar dúvidas e receber explicações personalizadas
                  </p>
                </CardContent>
              </Card>
            </div>

            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90"
              onClick={() => setIsProfileModalOpen(true)}
            >
              Começar a Aprender
              <Zap className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>

        <ProfileSetupModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          onComplete={handleProfileComplete}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        user={{
          name: "Estudante",
          level: user.currentLevel,
          xp: user.totalXp,
          totalXp: user.totalXp,
          currentStreak: user.currentStreak,
        }}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">Olá, Estudante!</h2>
            <p className="text-muted-foreground">Continue sua jornada de aprendizado em Java</p>
          </div>

          <ProgressDashboard stats={user} />

          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Conquistas</h3>
            <AchievementsGrid achievements={user.achievements} />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Lições</h3>
            <div className="grid gap-6">
              {lessons.map((lesson) => (
                <Card
                  key={lesson.id}
                  className={`transition-all hover:shadow-md ${lesson.locked ? "opacity-60" : "hover:border-primary/50"}`}
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          lesson.completed
                            ? "bg-accent text-accent-foreground"
                            : lesson.locked
                              ? "bg-muted text-muted-foreground"
                              : "bg-primary text-primary-foreground"
                        }`}
                      >
                        {lesson.completed ? <Star className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{lesson.title}</CardTitle>
                        <CardDescription>{lesson.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={lesson.level === "Iniciante" ? "secondary" : "outline"}>{lesson.level}</Badge>
                      <Badge variant="outline" className="text-accent border-accent">
                        +{lesson.xp} XP
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {lesson.locked ? (
                      <Button className="w-full" disabled>
                        Bloqueado
                      </Button>
                    ) : (
                      <Link href={`/lesson/${lesson.id}`}>
                        <Button
                          className="w-full"
                          variant={lesson.completed ? "outline" : "default"}
                          onClick={() => !lesson.completed && handleLessonComplete(lesson.xp)}
                        >
                          {lesson.completed ? "Revisar Lição" : "Iniciar Lição"}
                        </Button>
                      </Link>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <XpAnimation xpGained={xpGained} show={showXpAnimation} onComplete={() => setShowXpAnimation(false)} />

      <AchievementPopup achievement={newAchievement} onClose={() => setNewAchievement(null)} />
    </div>
  )
}
