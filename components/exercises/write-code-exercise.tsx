"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Code, HelpCircle, Eye } from "lucide-react"
import { CodeSuggestions } from "@/components/code-suggestions"

interface WriteCodeExerciseProps {
  question: string
  expectedOutput: string
  solution: string
  onAnswer: (answer: string) => void
  showFeedback: boolean
  explanation: string
}

export function WriteCodeExercise({
  question,
  expectedOutput,
  solution,
  onAnswer,
  showFeedback,
  explanation,
}: WriteCodeExerciseProps) {
  const [userCode, setUserCode] = useState("")
  const [showSolution, setShowSolution] = useState(false)

  const handleSubmit = () => {
    onAnswer(userCode)
  }

  const handleApplySuggestion = (suggestedCode: string) => {
    setUserCode(suggestedCode)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start space-x-2">
        <HelpCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
        <h3 className="text-lg font-semibold text-balance">{question}</h3>
      </div>

      <Card className="bg-muted/30">
        <CardContent className="p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Eye className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Saída esperada:</span>
          </div>
          <code className="block bg-background p-3 rounded border font-mono text-sm">{expectedOutput}</code>
        </CardContent>
      </Card>

      <Card className="bg-card">
        <CardContent className="p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Code className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">Seu código:</span>
          </div>

          <Textarea
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            className="font-mono text-sm min-h-[150px]"
            placeholder="Escreva seu código Java aqui..."
            disabled={showFeedback}
          />
        </CardContent>
      </Card>

      {userCode && !showFeedback && (
        <CodeSuggestions currentCode={userCode} onApplySuggestion={handleApplySuggestion} />
      )}

      {!showFeedback && (
        <Button onClick={handleSubmit} disabled={!userCode.trim()} className="w-full">
          Executar Código
        </Button>
      )}

      {showFeedback && (
        <>
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Código submetido!</h4>
                  <p className="text-sm text-muted-foreground mb-3">{explanation}</p>

                  <Button variant="outline" size="sm" onClick={() => setShowSolution(!showSolution)}>
                    {showSolution ? "Ocultar" : "Ver"} Solução Exemplo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {showSolution && (
            <Card className="bg-muted/30">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Code className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Solução exemplo:</span>
                </div>
                <pre className="font-mono text-sm bg-background p-3 rounded border overflow-x-auto">{solution}</pre>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
