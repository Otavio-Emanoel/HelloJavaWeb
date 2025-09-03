"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, XCircle, HelpCircle } from "lucide-react"

interface MultipleChoiceExerciseProps {
  question: string
  options: string[]
  onAnswer: (answer: number) => void
  showFeedback: boolean
  correctAnswer: number
  explanation: string
}

export function MultipleChoiceExercise({
  question,
  options,
  onAnswer,
  showFeedback,
  correctAnswer,
  explanation,
}: MultipleChoiceExerciseProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      onAnswer(selectedAnswer)
    }
  }

  const getOptionStyle = (index: number) => {
    if (!showFeedback) {
      return selectedAnswer === index ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
    }

    if (index === correctAnswer) {
      return "border-green-500 bg-green-50 text-green-700"
    }

    if (selectedAnswer === index && index !== correctAnswer) {
      return "border-red-500 bg-red-50 text-red-700"
    }

    return "border-border opacity-60"
  }

  const getOptionIcon = (index: number) => {
    if (!showFeedback) return null

    if (index === correctAnswer) {
      return <CheckCircle className="w-5 h-5 text-green-600" />
    }

    if (selectedAnswer === index && index !== correctAnswer) {
      return <XCircle className="w-5 h-5 text-red-600" />
    }

    return null
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start space-x-2">
        <HelpCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
        <h3 className="text-lg font-semibold text-balance">{question}</h3>
      </div>

      <div className="space-y-3">
        {options.map((option, index) => (
          <Card
            key={index}
            className={`cursor-pointer transition-all ${getOptionStyle(index)} ${
              !showFeedback ? "hover:shadow-sm" : ""
            }`}
            onClick={() => !showFeedback && setSelectedAnswer(index)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-xs font-semibold">
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span>{option}</span>
                </div>
                {getOptionIcon(index)}
              </div>
            </CardContent>
          </Card>
        ))}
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
