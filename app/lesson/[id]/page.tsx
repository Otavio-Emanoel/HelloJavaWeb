"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, CheckCircle, Lightbulb } from "lucide-react"
import { MultipleChoiceExercise } from "@/components/exercises/multiple-choice-exercise"
import { TrueFalseExercise } from "@/components/exercises/true-false-exercise"
import { CompleteCodeExercise } from "@/components/exercises/complete-code-exercise"
import { FixCodeExercise } from "@/components/exercises/fix-code-exercise"
import { WriteCodeExercise } from "@/components/exercises/write-code-exercise"
import { TheorySection } from "@/components/theory-section"
import { AIChat } from "@/components/ai-chat"

// Mock data - em produção, viria de uma API ou banco de dados
const lessonsData = {
  "1": {
    id: "1",
    title: "Introdução ao Java",
    description: "Aprenda os conceitos básicos da linguagem Java",
    sections: [
      {
        type: "theory",
        title: "O que é Java?",
        content: `Java é uma linguagem de programação orientada a objetos, desenvolvida pela Sun Microsystems (agora Oracle) em 1995.

**Características principais:**
- **Portabilidade**: "Write once, run anywhere" (WORA)
- **Orientação a objetos**: Tudo em Java é um objeto
- **Segurança**: Possui recursos de segurança integrados
- **Robustez**: Gerenciamento automático de memória

**Exemplo básico:**
\`\`\`java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\``,
      },
      {
        type: "multiple-choice",
        question: "Qual empresa desenvolveu originalmente a linguagem Java?",
        options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
        correctAnswer: 1,
        explanation:
          "Java foi desenvolvida pela Sun Microsystems em 1995, que posteriormente foi adquirida pela Oracle.",
      },
      {
        type: "true-false",
        question: "Java é uma linguagem compilada que gera bytecode.",
        correctAnswer: true,
        explanation: "Correto! Java é compilada para bytecode, que é executado pela JVM (Java Virtual Machine).",
      },
      {
        type: "complete-code",
        question: "Complete o código para imprimir 'Hello Java!' no console:",
        code: `public class HelloJava {
    public static void main(String[] args) {
        System.out.___("Hello Java!");
    }
}`,
        correctAnswer: "println",
        explanation: "System.out.println() é usado para imprimir texto no console com uma quebra de linha.",
      },
      {
        type: "fix-code",
        question: "Corrija o erro no código abaixo:",
        code: `public class MyClass {
    public static void main(String[] args) {
        system.out.println("Hello!");
    }
}`,
        correctCode: `public class MyClass {
    public static void main(String[] args) {
        System.out.println("Hello!");
    }
}`,
        explanation: "O 'S' em 'System' deve ser maiúsculo. Java é case-sensitive!",
      },
      {
        type: "write-code",
        question:
          "Escreva um programa Java que declare uma variável chamada 'nome' com seu nome e imprima uma saudação:",
        expectedOutput: "Olá, [seu nome]!",
        solution: `public class Saudacao {
    public static void main(String[] args) {
        String nome = "João";
        System.out.println("Olá, " + nome + "!");
    }
}`,
        explanation: "Declaramos uma String, atribuímos um valor e concatenamos com o texto da saudação.",
      },
    ],
  },
}

export default function LessonPage() {
  const params = useParams()
  const router = useRouter()
  const lessonId = params.id as string

  const [currentSection, setCurrentSection] = useState(0)
  const [answers, setAnswers] = useState<Record<number, any>>({})
  const [showFeedback, setShowFeedback] = useState<Record<number, boolean>>({})
  const [lessonCompleted, setLessonCompleted] = useState(false)

  const lesson = lessonsData[lessonId as keyof typeof lessonsData]

  useEffect(() => {
    if (!lesson) {
      router.push("/")
    }
  }, [lesson, router])

  if (!lesson) {
    return <div>Lição não encontrada</div>
  }

  const progress = ((currentSection + 1) / lesson.sections.length) * 100
  const currentSectionData = lesson.sections[currentSection]

  const handleAnswer = (answer: any) => {
    setAnswers((prev) => ({ ...prev, [currentSection]: answer }))
    setShowFeedback((prev) => ({ ...prev, [currentSection]: true }))
  }

  const handleNext = () => {
    if (currentSection < lesson.sections.length - 1) {
      setCurrentSection((prev) => prev + 1)
    } else {
      setLessonCompleted(true)
    }
  }

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection((prev) => prev - 1)
    }
  }

  const isAnswerCorrect = (sectionIndex: number) => {
    const section = lesson.sections[sectionIndex]
    const answer = answers[sectionIndex]

    switch (section.type) {
      case "multiple-choice":
        return answer === section.correctAnswer
      case "true-false":
        return answer === section.correctAnswer
      case "complete-code":
        return answer?.toLowerCase().trim() === section.correctAnswer.toLowerCase()
      case "fix-code":
      case "write-code":
        return answer && answer.trim().length > 0 // Simplified validation
      default:
        return true
    }
  }

  if (lessonCompleted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center">
          <CardHeader>
            <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
            <CardTitle className="text-2xl">Parabéns!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">Você completou a lição "{lesson.title}" com sucesso!</p>
            <Badge className="bg-accent text-accent-foreground">+50 XP</Badge>
            <div className="space-y-2">
              <Button onClick={() => router.push("/")} className="w-full">
                Voltar ao Menu
              </Button>
              <Button variant="outline" onClick={() => window.location.reload()} className="w-full">
                Refazer Lição
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderExercise = () => {
    const section = currentSectionData as any

    switch (section.type) {
      case "theory":
        return <TheorySection title={section.title} content={section.content} />

      case "multiple-choice":
        return (
          <MultipleChoiceExercise
            question={section.question}
            options={section.options}
            onAnswer={handleAnswer}
            showFeedback={showFeedback[currentSection]}
            correctAnswer={section.correctAnswer}
            explanation={section.explanation}
          />
        )

      case "true-false":
        return (
          <TrueFalseExercise
            question={section.question}
            onAnswer={handleAnswer}
            showFeedback={showFeedback[currentSection]}
            correctAnswer={section.correctAnswer}
            explanation={section.explanation}
          />
        )

      case "complete-code":
        return (
          <CompleteCodeExercise
            question={section.question}
            code={section.code}
            onAnswer={handleAnswer}
            showFeedback={showFeedback[currentSection]}
            correctAnswer={section.correctAnswer}
            explanation={section.explanation}
          />
        )

      case "fix-code":
        return (
          <FixCodeExercise
            question={section.question}
            code={section.code}
            correctCode={section.correctCode}
            onAnswer={handleAnswer}
            showFeedback={showFeedback[currentSection]}
            explanation={section.explanation}
          />
        )

      case "write-code":
        return (
          <WriteCodeExercise
            question={section.question}
            expectedOutput={section.expectedOutput}
            solution={section.solution}
            onAnswer={handleAnswer}
            showFeedback={showFeedback[currentSection]}
            explanation={section.explanation}
          />
        )

      default:
        return <div>Tipo de exercício não reconhecido</div>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" onClick={() => router.push("/")} className="flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>

            <div className="flex-1 max-w-md mx-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progresso</span>
                <span className="text-sm text-muted-foreground">
                  {currentSection + 1} de {lesson.sections.length}
                </span>
              </div>
              <Progress value={progress} />
            </div>

            <div className="flex items-center space-x-2">
              <Lightbulb className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">Dica</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">{lesson.title}</h1>
            <p className="text-muted-foreground">{lesson.description}</p>
          </div>

          <Card className="mb-6">
            <CardContent className="p-6">{renderExercise()}</CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handlePrevious} disabled={currentSection === 0}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Anterior
            </Button>

            <Button
              onClick={handleNext}
              disabled={currentSectionData.type !== "theory" && !showFeedback[currentSection]}
              className="bg-primary hover:bg-primary/90"
            >
              {currentSection === lesson.sections.length - 1 ? "Finalizar" : "Próximo"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>

      <AIChat />
    </div>
  )
}
