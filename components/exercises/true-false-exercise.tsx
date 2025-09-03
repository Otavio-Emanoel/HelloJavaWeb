"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, XCircle, HelpCircle } from "lucide-react"

interface TrueFalseExerciseProps {
  question: string
  onAnswer: (answer: boolean) => void
  showFeedback: boolean
  correctAnswer: boolean
  explanation: string
}

export function TrueFalseExercise({
  question,
  onAnswer,
  showFeedback,
  correctAnswer,
  explanation,
}: TrueFalseExerciseProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null)

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      onAnswer(selectedAnswer)
    }
  }

  const getButtonStyle = (value: boolean) => {
    if (!showFeedback) {
      return selectedAnswer === value ? "bg-primary text-primary-foreground" : "bg-background border-border"
    }

    if (value === correctAnswer) {
      return "bg-green-500 text-white border-green-500"
    }

    if (selectedAnswer === value && value !== correctAnswer) {
      return "bg-red-500 text-white border-red-500"
    }

    return "bg-background border-border opacity-60"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start space-x-2">
        <HelpCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
        <h3 className="text-lg font-semibold text-balance">{question}</h3>
      </div>

      <div className="flex gap-4 justify-center">
        <Button
          variant="outline"
          size="lg"
          className={`px-8 py-6 text-lg ${getButtonStyle(true)}`}
          onClick={() => !showFeedback && setSelectedAnswer(true)}
          disabled={showFeedback}
        >
          <div className="flex items-center space-x-2">
            {showFeedback && correctAnswer === true && <CheckCircle className="w-5 h-5" />}
            {showFeedback && selectedAnswer === true && correctAnswer !== true && <XCircle className="w-5 h-5" />}
            <span>Verdadeiro</span>
          </div>
        </Button>

        <Button
          variant="outline"
          size="lg"
          className={`px-8 py-6 text-lg ${getButtonStyle(false)}`}
          onClick={() => !showFeedback && setSelectedAnswer(false)}
          disabled={showFeedback}
        >
          <div className="flex items-center space-x-2">
            {showFeedback && correctAnswer === false && <CheckCircle className="w-5 h-5" />}
            {showFeedback && selectedAnswer === false && correctAnswer !== false && <XCircle className="w-5 h-5" />}
            <span>Falso</span>
          </div>
        </Button>
      </div>

      {!showFeedback && (
        <Button onClick={handleSubmit} disabled={selectedAnswer === null} className="w-full">
          Confirmar Resposta
        </Button>
      )}

      {showFeedback && (
        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <div className="flex items-start space-x-2">
              <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold mb-1">Explicação:</h4>
                <p className="text-sm text-muted-foreground">{explanation}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
