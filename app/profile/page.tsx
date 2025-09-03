"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Calendar, BookOpen, Target, Flame, Clock, TrendingUp, Award, Settings, ArrowLeft } from "lucide-react"
import { Header } from "@/components/header"
import Link from "next/link"
import { calculateLevel, getXpForNextLevel } from "@/lib/gamification"

// Mock user data - em produção viria de contexto/API
const mockUser = {
  name: "João Silva",
  email: "joao@email.com",
  avatar: "",
  totalXp: 1250,
  currentLevel: calculateLevel(1250),
  xpForNextLevel: getXpForNextLevel(calculateLevel(1250)),
  lessonsCompleted: 8,
  exercisesCompleted: 45,
  correctAnswers: 38,
  currentStreak: 7,
  longestStreak: 12,
  joinDate: new Date("2024-01-15"),
  lastActive: new Date(),
  studyTimeMinutes: 420, // 7 horas
  favoriteTopics: ["Classes", "Loops", "Arrays"],
}

const recentLessons = [
  {
    id: 1,
    title: "Introdução ao Java",
    completedAt: new Date("2024-03-01"),
    xpEarned: 50,
    score: 95,
    timeSpent: 25,
  },
  {
    id: 2,
    title: "Variáveis e Tipos",
    completedAt: new Date("2024-03-02"),
    xpEarned: 75,
    score: 88,
    timeSpent: 32,
  },
  {
    id: 3,
    title: "Estruturas de Controle",
    completedAt: new Date("2024-03-03"),
    xpEarned: 100,
    score: 92,
    timeSpent: 45,
  },
]

const weeklyProgress = [
  { day: "Seg", xp: 150 },
  { day: "Ter", xp: 200 },
  { day: "Qua", xp: 100 },
  { day: "Qui", xp: 250 },
  { day: "Sex", xp: 180 },
  { day: "Sáb", xp: 120 },
  { day: "Dom", xp: 90 },
]

const achievements = [
  {
    id: "first_lesson",
    name: "Primeiro Passo",
    description: "Complete sua primeira lição",
    icon: "🎯",
    unlockedAt: new Date("2024-01-15"),
    rarity: "common" as const,
  },
  {
    id: "streak_7",
    name: "Semana Completa",
    description: "Mantenha um streak de 7 dias",
    icon: "🔥",
    unlockedAt: new Date("2024-03-03"),
    rarity: "rare" as const,
  },
  {
    id: "level_5",
    name: "Desenvolvedor Júnior",
    description: "Alcance o nível 5",
    icon: "⭐",
    unlockedAt: new Date("2024-02-20"),
    rarity: "epic" as const,
  },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview")

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-800"
      case "rare":
        return "bg-blue-100 text-blue-800"
      case "epic":
        return "bg-purple-100 text-purple-800"
      case "legendary":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        user={{
          name: mockUser.name,
          level: mockUser.currentLevel,
          xp: mockUser.totalXp,
          totalXp: mockUser.totalXp,
          currentStreak: mockUser.currentStreak,
        }}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header do perfil */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/">
              <Button variant="ghost" className="flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar ao Menu
              </Button>
            </Link>
            <Button variant="outline" className="flex items-center bg-transparent">
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </Button>
          </div>

          {/* Card do perfil */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center space-x-6">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={mockUser.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                    {mockUser.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-foreground mb-2">{mockUser.name}</h1>
                  <p className="text-muted-foreground mb-4">{mockUser.email}</p>

                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-5 h-5 text-accent" />
                      <span className="font-medium">Nível {mockUser.currentLevel}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Flame className="w-5 h-5 text-orange-500" />
                      <span className="font-medium">{mockUser.currentStreak} dias</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        Membro desde {formatDate(mockUser.joinDate)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-2xl font-bold text-primary mb-1">{mockUser.totalXp.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground mb-2">XP Total</div>
                  <div className="w-32">
                    <Progress value={(mockUser.totalXp % 1000) / 10} className="h-2" />
                    <div className="text-xs text-muted-foreground mt-1">{mockUser.totalXp % 1000}/1000 XP</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs do perfil */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="progress">Progresso</TabsTrigger>
              <TabsTrigger value="achievements">Conquistas</TabsTrigger>
              <TabsTrigger value="history">Histórico</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Estatísticas rápidas */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <BookOpen className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">{mockUser.lessonsCompleted}</div>
                    <div className="text-sm text-muted-foreground">Lições</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 text-center">
                    <Target className="w-8 h-8 text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold">{mockUser.exercisesCompleted}</div>
                    <div className="text-sm text-muted-foreground">Exercícios</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 text-center">
                    <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">
                      {Math.round((mockUser.correctAnswers / mockUser.exercisesCompleted) * 100)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Precisão</div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{formatDuration(mockUser.studyTimeMinutes)}</div>
                    <div className="text-sm text-muted-foreground">Tempo Total</div>
                  </CardContent>
                </Card>
              </div>

              {/* Progresso semanal */}
              <Card>
                <CardHeader>
                  <CardTitle>Progresso desta Semana</CardTitle>
                  <CardDescription>XP ganho por dia</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end justify-between h-32 space-x-2">
                    {weeklyProgress.map((day, index) => (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div
                          className="w-full bg-gradient-to-t from-cyan-500 to-blue-600 rounded-t"
                          style={{ height: `${(day.xp / 250) * 100}%` }}
                        />
                        <div className="text-xs text-muted-foreground mt-2">{day.day}</div>
                        <div className="text-xs font-medium">{day.xp}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tópicos favoritos */}
              <Card>
                <CardHeader>
                  <CardTitle>Tópicos Favoritos</CardTitle>
                  <CardDescription>Seus assuntos mais estudados</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {mockUser.favoriteTopics.map((topic, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="progress" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Progresso de Nível</CardTitle>
                  <CardDescription>Seu caminho para o próximo nível</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Nível {mockUser.currentLevel}</span>
                    <span className="font-medium">Nível {mockUser.currentLevel + 1}</span>
                  </div>
                  <Progress value={(mockUser.totalXp % 1000) / 10} className="h-3" />
                  <div className="text-center text-sm text-muted-foreground">
                    {mockUser.totalXp % 1000} / 1000 XP para o próximo nível
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Streak Atual</CardTitle>
                  <CardDescription>Mantenha o ritmo de estudos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-orange-500 mb-2">{mockUser.currentStreak}</div>
                    <div className="text-muted-foreground mb-4">dias consecutivos</div>
                    <div className="text-sm text-muted-foreground">Recorde pessoal: {mockUser.longestStreak} dias</div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-6">
              <div className="grid gap-4">
                {achievements.map((achievement) => (
                  <Card key={achievement.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div className="text-3xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold">{achievement.name}</h3>
                            <Badge className={getRarityColor(achievement.rarity)}>{achievement.rarity}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                          <div className="text-xs text-muted-foreground">
                            Desbloqueado em {formatDate(achievement.unlockedAt)}
                          </div>
                        </div>
                        <Award className="w-6 h-6 text-accent" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Lições Recentes</CardTitle>
                  <CardDescription>Suas últimas atividades de aprendizado</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentLessons.map((lesson) => (
                      <div key={lesson.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium">{lesson.title}</h4>
                            <div className="text-sm text-muted-foreground">
                              {formatDate(lesson.completedAt)} • {formatDuration(lesson.timeSpent)}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-accent">+{lesson.xpEarned} XP</div>
                          <div className="text-sm text-muted-foreground">{lesson.score}% de acerto</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
