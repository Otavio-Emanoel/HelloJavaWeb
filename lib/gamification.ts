export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  unlockedAt?: Date
  requirement: {
    type: "lessons_completed" | "streak_days" | "xp_earned" | "exercises_correct"
    target: number
  }
}

export interface UserStats {
  totalXp: number
  currentLevel: number
  xpForNextLevel: number
  lessonsCompleted: number
  currentStreak: number
  longestStreak: number
  exercisesCompleted: number
  correctAnswers: number
  achievements: Achievement[]
  lastLoginDate?: Date
}

export const LEVEL_XP_REQUIREMENTS = [0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700, 3250, 3850, 4500, 5200, 5950]

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_lesson",
    title: "Primeiro Passo",
    description: "Complete sua primeira lição",
    icon: "🎯",
    unlocked: false,
    requirement: { type: "lessons_completed", target: 1 },
  },
  {
    id: "streak_3",
    title: "Consistente",
    description: "Mantenha uma sequência de 3 dias",
    icon: "🔥",
    unlocked: false,
    requirement: { type: "streak_days", target: 3 },
  },
  {
    id: "streak_7",
    title: "Dedicado",
    description: "Mantenha uma sequência de 7 dias",
    icon: "⚡",
    unlocked: false,
    requirement: { type: "streak_days", target: 7 },
  },
  {
    id: "xp_500",
    title: "Explorador",
    description: "Ganhe 500 XP total",
    icon: "🏆",
    unlocked: false,
    requirement: { type: "xp_earned", target: 500 },
  },
  {
    id: "perfect_10",
    title: "Perfeccionista",
    description: "Acerte 10 exercícios seguidos",
    icon: "💎",
    unlocked: false,
    requirement: { type: "exercises_correct", target: 10 },
  },
]

export function calculateLevel(totalXp: number): number {
  for (let i = LEVEL_XP_REQUIREMENTS.length - 1; i >= 0; i--) {
    if (totalXp >= LEVEL_XP_REQUIREMENTS[i]) {
      return i + 1
    }
  }
  return 1
}

export function getXpForNextLevel(currentLevel: number): number {
  if (currentLevel >= LEVEL_XP_REQUIREMENTS.length) {
    return (
      LEVEL_XP_REQUIREMENTS[LEVEL_XP_REQUIREMENTS.length - 1] + (currentLevel - LEVEL_XP_REQUIREMENTS.length + 1) * 1000
    )
  }
  return LEVEL_XP_REQUIREMENTS[currentLevel]
}

export function checkAchievements(stats: UserStats): Achievement[] {
  const newAchievements: Achievement[] = []

  stats.achievements.forEach((achievement) => {
    if (!achievement.unlocked) {
      let shouldUnlock = false

      switch (achievement.requirement.type) {
        case "lessons_completed":
          shouldUnlock = stats.lessonsCompleted >= achievement.requirement.target
          break
        case "streak_days":
          shouldUnlock = stats.currentStreak >= achievement.requirement.target
          break
        case "xp_earned":
          shouldUnlock = stats.totalXp >= achievement.requirement.target
          break
        case "exercises_correct":
          shouldUnlock = stats.correctAnswers >= achievement.requirement.target
          break
      }

      if (shouldUnlock) {
        achievement.unlocked = true
        achievement.unlockedAt = new Date()
        newAchievements.push(achievement)
      }
    }
  })

  return newAchievements
}

export function calculateStreak(lastLoginDate?: Date): number {
  if (!lastLoginDate) return 0

  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const lastLogin = new Date(lastLoginDate)

  // Se o último login foi hoje, mantém a streak
  if (lastLogin.toDateString() === today.toDateString()) {
    return 1 // Simplified for demo
  }

  // Se foi ontem, continua a streak
  if (lastLogin.toDateString() === yesterday.toDateString()) {
    return 1 // Simplified for demo
  }

  // Senão, quebrou a streak
  return 0
}
