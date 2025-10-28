// app/login/page.tsx
"use client"

import AuthLayout from "@/components/Layouts/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useState } from "react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Login com:", email, password)
  }

  return (
    <AuthLayout
      title="Faça o login"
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
            placeholder="seuemail@exemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Senha</Label>
          <Input
            id="password"
            type="password"
            placeholder="Digite sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="text-right">
          <Link
            href="/recuperar-senha"
            className="text-sm text-blue-700 hover:underline"
          >
            Esqueceu a senha?
          </Link>
        </div>

        <Button type="submit" className="w-full bg-blue-900 hover:bg-blue-800">
          Login
        </Button>
      </form>
    </AuthLayout>
  )
}
