'use client';

import AuthLayout from "@/components/Layouts/AuthLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [view, setView] = useState<"login" | "cadastro">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [nome, setNome] = useState("")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/")
  }

  const handleCadastro = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Cadastro:", nome, email, password)
    setView("login")
  }

  if (view === "cadastro") {
    return (
      <AuthLayout
        title="Crie sua conta"
        subtitle="Bem-vindo de volta!"
        linkText="Login"
        onLinkClick={() => setView("login")}
        buttonText="Login"
      >
        <form onSubmit={handleCadastro} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="nome">Nome completo</Label>
            <Input
              id="nome"
              type="text"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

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
              placeholder="Crie uma senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full bg-blue-900 hover:bg-blue-800">
            Cadastrar
          </Button>
        </form>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Faça o login"
      subtitle="Não tem conta?"
      linkText="Cadastrar"
      onLinkClick={() => setView("cadastro")}
      buttonText="Cadastrar"
    >
      <form onSubmit={handleLogin} className="space-y-5">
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
            href="/recuperar_senha"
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
