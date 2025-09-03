"use client"

import { Card, CardContent } from "@/components/ui/card"
import { BookOpen } from "lucide-react"

interface TheorySectionProps {
  title: string
  content: string
}

export function TheorySection({ title, content }: TheorySectionProps) {
  // Parse content with basic markdown-like formatting
  const parseContent = (text: string) => {
    return text.split("\n").map((line, index) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <h3 key={index} className="font-semibold text-lg mt-4 mb-2">
            {line.slice(2, -2)}
          </h3>
        )
      }

      if (line.startsWith("- **")) {
        const parts = line.match(/- \*\*(.*?)\*\*: (.*)/)
        if (parts) {
          return (
            <li key={index} className="mb-2">
              <strong>{parts[1]}</strong>: {parts[2]}
            </li>
          )
        }
      }

      if (line.startsWith("```java")) {
        return (
          <div key={index} className="mt-4 mb-2 text-sm font-semibold text-muted-foreground">
            Exemplo:
          </div>
        )
      }

      if (line.startsWith("```") && line !== "```java") {
        return null
      }

      if (line.trim() === "") {
        return <br key={index} />
      }

      // Code lines (simple detection)
      if (line.includes("public class") || line.includes("System.out") || line.includes("    ")) {
        return (
          <code key={index} className="block bg-muted p-2 rounded text-sm font-mono mb-1">
            {line}
          </code>
        )
      }

      return (
        <p key={index} className="mb-2">
          {line}
        </p>
      )
    })
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <BookOpen className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>

      <Card className="bg-muted/30">
        <CardContent className="p-6">
          <div className="prose prose-sm max-w-none">{parseContent(content)}</div>
        </CardContent>
      </Card>
    </div>
  )
}
