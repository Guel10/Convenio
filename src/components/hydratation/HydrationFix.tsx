"use client";
import { useEffect, useState } from "react";

export default function HydrationFix() {
  // Força um re-render após a montagem inicial
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Força sincronização inicial entre servidor e cliente
    // Resolve problemas de hidratação relacionados a temas, fontes ou variáveis CSS
    setMounted(true);

    // Adiciona uma classe ao body para indicar que o cliente está renderizado
    document.body.classList.add('client-rendered');

    // Força um reflow para garantir que as mudanças de CSS sejam aplicadas
    void document.body.offsetHeight;

    // Garante que o layout seja recalculado após um pequeno delay
    const timer = setTimeout(() => {
      document.body.style.opacity = '1';
    }, 50);

    return () => clearTimeout(timer);
  }, []);
  if (!mounted) return null;

  
}
