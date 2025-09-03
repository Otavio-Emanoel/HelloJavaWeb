"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User } from "lucide-react"

interface ProfileSetupModalProps {
  isOpen: boolean
  onClose: () => void
  onComplete: (user: {
    name: string
    avatar: string
    gender: string
    age: string
    level: number
    xp: number
    totalXp: number
  }) => void
}

const avatarOptions = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Garland",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Jasmine",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Oscar",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
]

export function ProfileSetupModal({ isOpen, onClose, onComplete }: ProfileSetupModalProps) {
  const [name, setName] = useState("")
  const [selectedAvatar, setSelectedAvatar] = useState(avatarOptions[0])
  const [gender, setGender] = useState("")
  const [age, setAge] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !gender || !age) return

    onComplete({
      name: name.trim(),
      avatar: selectedAvatar,
      gender,
      age,
      level: 1,
      xp: 0,
      totalXp: 200,
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold">
            Crie seu perfil no <span className="text-primary">Hello</span>
            <span className="text-accent">Java</span>
          </DialogTitle>
          <DialogDescription className="text-center">
            Vamos personalizar sua experiência de aprendizado
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Escolha seu avatar</Label>
            <div className="flex justify-center mb-4">
              <Avatar className="w-20 h-20 border-4 border-primary/20">
                <AvatarImage src={selectedAvatar || "/placeholder.svg"} alt="Avatar selecionado" />
                <AvatarFallback>
                  <User className="w-8 h-8" />
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {avatarOptions.map((avatar, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`p-2 rounded-lg border-2 transition-colors ${
                    selectedAvatar === avatar
                      ? "border-primary bg-primary/10"
                      : "border-gray-200 hover:border-primary/50"
                  }`}
                >
                  <Avatar className="w-12 h-12 mx-auto">
                    <AvatarImage src={avatar || "/placeholder.svg"} alt={`Avatar ${index + 1}`} />
                    <AvatarFallback>
                      <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                </button>
              ))}
            </div>
          </div>

          {/* Name Input */}
          <div className="space-y-2">
            <Label htmlFor="name">Como você gostaria de ser chamado?</Label>
            <Input
              id="name"
              type="text"
              placeholder="Digite seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Gender Selection */}
          <div className="space-y-2">
            <Label htmlFor="gender">Gênero</Label>
            <Select value={gender} onValueChange={setGender} required>
              <SelectTrigger>
                <SelectValue placeholder="Selecione seu gênero" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="masculino">Masculino</SelectItem>
                <SelectItem value="feminino">Feminino</SelectItem>
                <SelectItem value="nao-binario">Não-binário</SelectItem>
                <SelectItem value="prefiro-nao-dizer">Prefiro não dizer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Age Selection */}
          <div className="space-y-2">
            <Label htmlFor="age">Faixa etária</Label>
            <Select value={age} onValueChange={setAge} required>
              <SelectTrigger>
                <SelectValue placeholder="Selecione sua idade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="13-17">13-17 anos</SelectItem>
                <SelectItem value="18-24">18-24 anos</SelectItem>
                <SelectItem value="25-34">25-34 anos</SelectItem>
                <SelectItem value="35-44">35-44 anos</SelectItem>
                <SelectItem value="45-54">45-54 anos</SelectItem>
                <SelectItem value="55+">55+ anos</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full" disabled={!name.trim() || !gender || !age}>
            Começar a aprender Java! 🚀
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
