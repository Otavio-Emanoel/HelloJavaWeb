"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Lightbulb, X } from "lucide-react"

interface CodeSuggestion {
  id: string
  title: string
  description: string
  code: string
  category: "syntax" | "best-practice" | "optimization" | "error-fix"
}

interface CodeSuggestionsProps {
  currentCode: string
  onApplySuggestion: (code: string) => void
}

export function CodeSuggestions({ currentCode, onApplySuggestion }: CodeSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<CodeSuggestion[]>([])
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const newSuggestions = analyzecode(currentCode)
    setSuggestions(newSuggestions)
    setIsVisible(newSuggestions.length > 0)
  }, [currentCode])

  const analyzecode = (code: string): CodeSuggestion[] => {
    const suggestions: CodeSuggestion[] = []
    const lowerCode = code.toLowerCase()

    // Verifica problemas comuns de sintaxe
    if (lowerCode.includes("system.out.print") && !code.includes(";")) {
      suggestions.push({
        id: "missing-semicolon",
        title: "Ponto e vírgula ausente",
        description: "Adicione ponto e vírgula no final da instrução",
        code: code + ";",
        category: "syntax",
      })
    }

    // Verifica uso de Scanner sem import
    if (lowerCode.includes("scanner") && !lowerCode.includes("import java.util.scanner")) {
      suggestions.push({
        id: "missing-scanner-import",
        title: "Import do Scanner ausente",
        description: "Adicione o import para usar Scanner",
        code: "import java.util.Scanner;\n\n" + code,
        category: "syntax",
      })
    }

    // Verifica declaração de variáveis sem inicialização
    if (lowerCode.includes("int ") && !code.includes("=")) {
      suggestions.push({
        id: "initialize-variable",
        title: "Inicialize a variável",
        description: "É uma boa prática inicializar variáveis ao declará-las",
        code: code.replace(/int\s+(\w+);/, "int $1 = 0;"),
        category: "best-practice",
      })
    }

    // Verifica uso de magic numbers
    const magicNumberRegex = /\b(?!0|1)\d{2,}\b/g
    if (magicNumberRegex.test(code)) {
      suggestions.push({
        id: "magic-numbers",
        title: "Evite números mágicos",
        description: "Use constantes nomeadas para valores específicos",
        code: "// Declare constantes no início da classe\nprivate static final int VALOR_MAXIMO = 100;\n\n" + code,
        category: "best-practice",
      })
    }

    // Verifica métodos muito longos
    const lines = code.split("\n").length
    if (lines > 20) {
      suggestions.push({
        id: "long-method",
        title: "Método muito longo",
        description: "Considere dividir em métodos menores para melhor legibilidade",
        code: code,
        category: "optimization",
      })
    }

    // Verifica uso de == para comparar Strings
    if (code.includes('== "') || code.includes('" ==')) {
      suggestions.push({
        id: "string-comparison",
        title: "Comparação de String incorreta",
        description: "Use .equals() para comparar Strings",
        code: code.replace(/(\w+)\s*==\s*"([^"]*)"/, '$1.equals("$2")'),
        category: "error-fix",
      })
    }

    return suggestions.slice(0, 3) // Máximo 3 sugestões
  }

  const getCategoryColor = (category: CodeSuggestion["category"]) => {
    switch (category) {
      case "syntax":
        return "bg-red-100 text-red-800"
      case "best-practice":
        return "bg-blue-100 text-blue-800"
      case "optimization":
        return "bg-green-100 text-green-800"
      case "error-fix":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryLabel = (category: CodeSuggestion["category"]) => {
    switch (category) {
      case "syntax":
        return "Sintaxe"
      case "best-practice":
        return "Boas Práticas"
      case "optimization":
        return "Otimização"
      case "error-fix":
        return "Correção"
      default:
        return "Geral"
    }
  }

  if (!isVisible || suggestions.length === 0) {
    return null
  }

  return (
    <Card className="mt-4 border-l-4 border-l-amber-500 bg-amber-50">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-600" />
            <h3 className="font-medium text-amber-800">Sugestões de Código</h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsVisible(false)}
            className="h-6 w-6 p-0 text-amber-600 hover:bg-amber-100"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>

        <div className="space-y-3">
          {suggestions.map((suggestion) => (
            <div key={suggestion.id} className="bg-white rounded-lg p-3 border">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-sm text-gray-900">{suggestion.title}</h4>
                    <Badge variant="secondary" className={`text-xs ${getCategoryColor(suggestion.category)}`}>
                      {getCategoryLabel(suggestion.category)}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{suggestion.description}</p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onApplySuggestion(suggestion.code)}
                  className="text-xs h-7 px-2 bg-amber-500 text-white border-amber-500 hover:bg-amber-600"
                >
                  Aplicar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
