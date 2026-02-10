# Componentes do Projeto My-Convênio

## Visão Geral

Este documento descreve os principais componentes utilizados no projeto My-Convênio, suas responsabilidades e como eles se integram para formar a aplicação.

## Componentes de Hidratação

### ClientLayout.tsx

**Propósito**: Envolver o conteúdo principal da aplicação para garantir que seja renderizado apenas no cliente.

**Implementação**:
```tsx
"use client";
import { useEffect, useState } from "react";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <div suppressHydrationWarning style={{ display: 'contents' }}>
      {hasMounted ? children : <div style={{ visibility: 'hidden', height: '100%', width: '100%' }}></div>}
    </div>
  );
}
```

**Como funciona**:
1. Usa o estado `hasMounted` para controlar se o componente já foi montado no cliente
2. Quando não montado, renderiza um div invisível para manter o espaço
3. Quando montado, renderiza o conteúdo normal
4. Usa `suppressHydrationWarning` para evitar avisos de hidratação
5. Usa `display: 'contents'` para não afetar o layout da página

### ClientOnly.tsx

**Propósito**: Renderizar componentes específicos apenas no lado do cliente.

**Implementação**:
```tsx
"use client";
import { useEffect, useState } from "react";

export default function ClientOnly({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div suppressHydrationWarning style={{ display: 'contents' }}>
      {mounted ? children : <div style={{ height: 'auto', minHeight: '1px' }}></div>}
    </div>
  );
}
```

**Como funciona**:
1. Similar ao ClientLayout, mas projetado para envolver componentes específicos
2. Usa um placeholder menor quando não montado
3. Ideal para componentes que dependem de APIs do navegador

### HydrationFix.tsx

**Propósito**: Aplicar correções globais para problemas de hidratação.

**Implementação**:
```tsx
"use client";
import { useEffect, useState } from "react";

export default function HydrationFix() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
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

  return null;
}
```

**Como funciona**:
1. Não renderiza nenhum elemento visível (retorna `null`)
2. Adiciona a classe `client-rendered` ao body quando montado
3. Força um reflow para garantir que as mudanças de CSS sejam aplicadas
4. Usa um timer para garantir que o layout seja recalculado após um pequeno delay

### SuppressHydration.tsx

**Propósito**: Suprimir avisos de hidratação para elementos específicos.

**Implementação**:
```tsx
'use client';
import { Fragment } from 'react';

interface SuppressHydrationProps {
  children: React.ReactNode;
}

export default function SuppressHydration({ children }: SuppressHydrationProps) {
  return <div suppressHydrationWarning style={{ display: 'contents' }}>{children}</div>;
}
```

**Como funciona**:
1. Envolve o conteúdo em um div com `suppressHydrationWarning`
2. Usa `display: 'contents'` para não afetar o layout
3. Ideal para elementos específicos que podem causar avisos de hidratação

## Integração dos Componentes

### Layout Principal (layout.tsx)

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "./components/ClientLayout";

// Configuração de fontes
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meu Convênio",
  description: "Plataforma de gestão de convênios",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt">
      <head>
        <meta name="google" content="notranslate" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
```

### Página Principal (page.tsx)

```tsx
import Image from "next/image";
import ClientOnly from "./components/ClientOnly";
import HydrationFix from "./components/HydrationFix";
import SuppressHydration from "./components/SuppressHydration";

export default function Home() {
  return (
    <>
      {/* Executa correções de hidratação no cliente */}
      <HydrationFix />

      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
          <ClientOnly>
            <SuppressHydration>
              <Image
                className="dark:invert"
                src="/next.svg"
                alt="Next.js logo"
                width={180}
                height={38}
                priority
              />
            </SuppressHydration>
            
            {/* Outros elementos da página */}
          </ClientOnly>
        </main>

        <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
          <ClientOnly>
            {/* Links do rodapé envolvidos em SuppressHydration */}
          </ClientOnly>
        </footer>
      </div>
    </>
  );
}
```

## Fluxo de Renderização

1. O servidor renderiza o HTML inicial
2. O cliente recebe o HTML e inicia o processo de hidratação
3. `ClientLayout` inicialmente renderiza um placeholder invisível
4. `HydrationFix` adiciona a classe `client-rendered` ao body
5. Quando `ClientLayout` é montado, ele renderiza o conteúdo real
6. Os componentes `ClientOnly` e `SuppressHydration` seguem o mesmo padrão

## Considerações de Desempenho

- A estratégia de hidratação pode causar um pequeno atraso na exibição do conteúdo
- O uso de placeholders ajuda a evitar mudanças bruscas de layout
- A classe `client-rendered` permite controlar a visibilidade de elementos problemáticos
- O forçamento de reflow garante que as mudanças de CSS sejam aplicadas corretamente

## Melhores Práticas

1. Use `ClientLayout` para envolver o conteúdo principal da aplicação
2. Use `ClientOnly` para componentes que dependem de APIs do navegador
3. Use `SuppressHydration` para elementos específicos que podem causar avisos de hidratação
4. Inclua `HydrationFix` no topo da página principal
5. Evite usar APIs do navegador durante a renderização inicial