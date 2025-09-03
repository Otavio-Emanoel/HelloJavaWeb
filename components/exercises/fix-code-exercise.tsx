"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, XCircle, Code, HelpCircle } from "lucide-react"
import { CodeSuggestions } from "@/components/code-suggestions"

interface FixCodeExerciseProps {
  question: string
  code: string
  correctCode: string
  onAnswer: (answer: string) => void
  showFeedback: boolean
  explanation: string
}

export function FixCodeExercise({
  question,
  code,
  correctCode,
  onAnswer,
  showFeedback,
  explanation,
}: FixCodeExerciseProps) {
  const [userCode, setUserCode] = useState(code)

  const handleSubmit = () => {
    onAnswer(userCode)
  }

  const handleApplySuggestion = (suggestedCode: string) => {
    setUserCode(suggestedCode)
  }

  const isCorrect = userCode.trim().replace(/\s+/g, " ") === correctCode.trim().replace(/\s+/g, " ")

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
            <span className="text-sm font-medium text-muted-foreground">
              {showFeedback ? "Seu código:" : "Código com erro (edite para corrigir):"}
            </span>
          </div>

          {showFeedback ? (
            <pre
              className={`font-mono text-sm p-4 rounded-lg ${
                isCorrect ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
              }`}
            >
              {userCode}
            </pre>
          ) : (
            <Textarea
              value={userCode}
              onChange={(e) => setUserCode(e.target.value)}
              className="font-mono text-sm min-h-[120px]"
              placeholder="Edite o código aqui..."
            />
          )}
        </CardContent>
      </Card>

      {userCode !== code && !showFeedback && (
        <CodeSuggestions currentCode={userCode} onApplySuggestion={handleApplySuggestion} />
      )}

      {showFeedback && !isCorrect && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 mb-3">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Código correto:</span>
            </div>
            <pre className="font-mono text-sm bg-white p-3 rounded border">{correctCode}</pre>
          </CardContent>
        </Card>
      )}

      {!showFeedback && (
        <Button onClick={handleSubmit} disabled={userCode.trim() === code.trim()} className="w-full">
          Verificar Correção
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
                <h4 className="font-semibold mb-1">{isCorrect ? "Excelente!" : "Quase lá!"}</h4>
                <p className="text-sm text-muted-foreground">{explanation}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
