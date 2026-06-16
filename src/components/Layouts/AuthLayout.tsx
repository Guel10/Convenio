// components/AuthLayout.tsx
import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
  linkText: string
  linkHref?: string
  onLinkClick?: () => void
  buttonText: string
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  linkHref,
  onLinkClick,
  buttonText,
}: AuthLayoutProps) {
  return (
    <div className="flex h-screen">
      {/* Lado esquerdo */}
      <div className="hidden md:flex w-1/3 bg-blue-900 text-white flex-col justify-center items-center p-8">
        <h1 className="text-3xl font-bold mb-6">CONVEFLOW</h1>
        <p className="mb-2">{subtitle}</p>
        {onLinkClick ? (
          <Button
            type="button"
            onClick={onLinkClick}
            className="text-white border-white hover:bg-white hover:text-blue-900"
          >
            {buttonText}
          </Button>
        ) : (
          <Link href={linkHref!}>
            <Button
              className="text-white border-white hover:bg-white hover:text-blue-900"
            >
              {buttonText}
            </Button>
          </Link>
        )}
        <img src="/logo-teia.png" alt="Logo TEIA" className="mt-10 w-32" />
      </div>

      {/* Lado direito */}
      <div className="flex-1 flex justify-center items-center bg-gray-50">
        <div className="bg-white p-10 rounded-lg shadow-md w-[400px]">
          <h2 className="text-center text-xl font-semibold mb-6">{title}</h2>
          {children}
        </div>
      </div>
    </div>
  )
}
