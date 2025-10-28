// app/recuperar-senha/page.tsx
"use client"

import AuthLayout from "@/components/Layouts/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Recuperar senha para:", email)
  }

  return (
    <AuthLayout
      title="Recuperação de senha"
      subtitle="Não tem conta?"
      linkText="Cadastrar"
      linkHref="/cadastro"
      buttonText="Cadastrar"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <Button type="submit" className="w-full bg-blue-900 hover:bg-blue-800">
          Confirmar
        </Button>
      </form>
    </AuthLayout>
  )
}
