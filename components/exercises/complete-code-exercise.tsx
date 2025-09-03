"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, XCircle, Code, HelpCircle } from "lucide-react"

interface CompleteCodeExerciseProps {
  question: string
  code: string
  onAnswer: (answer: string) => void
  showFeedback: boolean
  correctAnswer: string
  explanation: string
}

export function CompleteCodeExercise({
  question,
  code,
  onAnswer,
  showFeedback,
  correctAnswer,
  explanation,
}: CompleteCodeExerciseProps) {
  const [userAnswer, setUserAnswer] = useState("")

  const handleSubmit = () => {
    onAnswer(userAnswer)
  }

  const isCorrect = userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase()

  const renderCodeWithInput = () => {
    const parts = code.split("___")

    return (
      <div className="font-mono text-sm bg-muted p-4 rounded-lg">
        {parts.map((part, index) => (
          <span key={index}>
            {part}
            {index < parts.length - 1 &&
              (showFeedback ? (
                <span
                  className={`px-2 py-1 rounded ${isCorrect ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"}`}
                >
                  {userAnswer || "___"}
                </span>
              ) : (
                <Input
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  className="inline-block w-24 h-6 px-2 py-0 text-sm font-mono mx-1"
                  placeholder="___"
                />
              ))}
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start space-x-2">
        <HelpCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
        <h3 className="text-lg font-semibold text-balance">{question}</h3>
      </div>

      <Card className="bg-card">
        <CardContent className="p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Code className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Código Java</span>
          </div>
          {renderCodeWithInput()}
        </CardContent>
      </Card>

      {!showFeedback && (
        <Button onClick={handleSubmit} disabled={!userAnswer.trim()} className="w-full">
          Verificar Código
        </Button>
      )}

      {showFeedback && (
        <Card className={`${isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}>
          <CardContent className="p-4">
            <div className="flex items-start space-x-2">
              {isCorrect ? (
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
              )}
              <div>
                <h4 className="font-semibold mb-1">{isCorrect ? "Correto!" : "Incorreto"}</h4>
                {!isCorrect && (
                  <p className="text-sm mb-2">
                    Resposta correta: <code className="bg-white px-1 rounded">{correctAnswer}</code>
                  </p>
                )}
                <p className="text-sm text-muted-foreground">{explanation}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
