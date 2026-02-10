# Guia de Hidratação para Next.js

## Introdução

Este guia explica como lidar com problemas comuns de hidratação em aplicações Next.js, especialmente quando se trabalha com o App Router. A hidratação é o processo pelo qual o React "revive" o HTML gerado pelo servidor, adicionando manipuladores de eventos e tornando a página interativa.

## Problemas Comuns de Hidratação

### 1. Erro de Incompatibilidade de Conteúdo

O erro mais comum é quando o conteúdo renderizado no servidor não corresponde ao conteúdo renderizado no cliente. Isso pode acontecer por várias razões:

- Uso de APIs do navegador durante a renderização (como `window`, `document`, etc.)
- Diferenças de timezone ou locale entre servidor e cliente
- Uso de dados aleatórios ou timestamps

### 2. Avisos de Hidratação

Os avisos de hidratação aparecem no console quando o React detecta uma incompatibilidade entre o HTML gerado pelo servidor e o que seria gerado pelo cliente. Esses avisos não quebram a aplicação, mas podem indicar problemas potenciais.

## Soluções Implementadas

Este projeto implementa várias soluções para lidar com problemas de hidratação:

### 1. ClientLayout

O componente `ClientLayout` é usado para envolver todo o conteúdo da aplicação no arquivo `layout.tsx`. Ele garante que o conteúdo seja renderizado apenas no cliente, evitando problemas de hidratação.

```tsx
// Como usar
import ClientLayout from "./components/ClientLayout";

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
```

### 2. ClientOnly

O componente `ClientOnly` é usado para envolver partes específicas da interface que dependem de APIs do navegador ou que podem causar problemas de hidratação.

```tsx
// Como usar
import ClientOnly from "./components/ClientOnly";

export default function MyComponent() {
  return (
    <div>
      <h1>Conteúdo renderizado no servidor</h1>
      <ClientOnly>
        <div>Este conteúdo só será renderizado no cliente</div>
      </ClientOnly>
    </div>
  );
}
```

### 3. HydrationFix

O componente `HydrationFix` deve ser incluído no topo da sua página principal. Ele aplica correções globais para problemas de hidratação, como adicionar classes ao body e forçar re-renderizações.

```tsx
// Como usar
import HydrationFix from "./components/HydrationFix";

export default function Home() {
  return (
    <>
      <HydrationFix />
      <div>Conteúdo da página</div>
    </>
  );
}
```

### 4. SuppressHydration

O componente `SuppressHydration` é usado para envolver elementos específicos que podem causar avisos de hidratação, como imagens ou links com conteúdo dinâmico.

```tsx
// Como usar
import SuppressHydration from "./components/SuppressHydration";
import Image from "next/image";

export default function MyComponent() {
  return (
    <SuppressHydration>
      <Image src="/my-image.png" alt="Minha imagem" width={200} height={200} />
    </SuppressHydration>
  );
}
```

## Estratégia CSS para Hidratação

O projeto utiliza uma estratégia CSS para lidar com problemas de hidratação visíveis:

```css
/* Em globals.css */
.client-rendered [data-hydration-fix] {
  visibility: visible !important;
}

[data-hydration-fix] {
  visibility: hidden;
}
```

Esta abordagem oculta elementos com o atributo `data-hydration-fix` até que o cliente esteja totalmente renderizado, evitando flashes de conteúdo incorreto.

## Boas Práticas

1. **Evite APIs do Navegador na Renderização Inicial**: Não use `window`, `document`, `localStorage`, etc. diretamente no componente. Use hooks como `useEffect` para acessá-los após a montagem.

2. **Use `suppressHydrationWarning` com Moderação**: Este atributo deve ser usado apenas quando você tem certeza de que a diferença entre servidor e cliente é esperada e não afeta a funcionalidade.

3. **Prefira Renderização no Cliente para Conteúdo Dinâmico**: Para conteúdo que depende de dados do cliente (como timezone, locale, etc.), use os componentes `ClientOnly` ou `SuppressHydration`.

4. **Teste em Diferentes Ambientes**: Problemas de hidratação podem se manifestar de maneira diferente em desenvolvimento e produção. Teste sua aplicação em ambos os ambientes.

## Depuração de Problemas de Hidratação

Se você ainda encontrar problemas de hidratação:

1. **Verifique o Console**: Os avisos de hidratação no console geralmente indicam o componente problemático.

2. **Use o React DevTools**: Inspecione a árvore de componentes para identificar onde a incompatibilidade está ocorrendo.

3. **Isole o Problema**: Tente remover partes da interface até identificar o componente específico que está causando o problema.

4. **Compare o HTML**: Compare o HTML gerado pelo servidor com o HTML gerado pelo cliente para identificar diferenças.

## Recursos Adicionais

- [Documentação do Next.js sobre Hidratação](https://nextjs.org/docs/app/building-your-application/rendering/client-components)
- [Guia do React sobre Hidratação](https://react.dev/reference/react-dom/hydrate)
- [Estratégias para Evitar Problemas de Hidratação](https://www.joshwcomeau.com/react/the-perils-of-rehydration/)