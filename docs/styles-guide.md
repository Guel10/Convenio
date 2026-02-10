# Guia de Estilos do Projeto My-Convênio

## Visão Geral

Este documento descreve a estrutura de estilos e CSS utilizada no projeto My-Convênio, incluindo a configuração de fontes, variáveis CSS, temas e estratégias para lidar com problemas de hidratação.

## Tecnologias de Estilização

### Tailwind CSS

O projeto utiliza o Tailwind CSS como framework principal de estilização. O Tailwind CSS é uma abordagem utility-first para CSS, onde você aplica classes utilitárias diretamente nos elementos HTML.

**Exemplo de uso**:
```tsx
<div className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
  {/* Conteúdo */}
</div>
```

### Variáveis CSS

O projeto utiliza variáveis CSS para definir cores, fontes e outros valores reutilizáveis. Essas variáveis são definidas no arquivo `globals.css`.

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}

:root {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

## Configuração de Fontes

### Fontes Geist

O projeto utiliza as fontes Geist e Geist Mono da Vercel, importadas do Google Fonts. Essas fontes são configuradas no arquivo `layout.tsx`.

```tsx
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
```

As variáveis de fonte são então aplicadas ao elemento `body`:

```tsx
<body
  className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
>
  {/* Conteúdo */}
</body>
```

### Uso de Fontes

As fontes são aplicadas através de variáveis CSS no arquivo `globals.css`:

```css
body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

code, pre {
  font-family: var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}
```

## Tema Claro/Escuro

O projeto suporta temas claro e escuro através de variáveis CSS e media queries. O tema é definido no arquivo `globals.css`.

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

Essas variáveis são então utilizadas em todo o projeto para definir cores de texto, fundo e outros elementos.

## Estratégia CSS para Hidratação

O projeto utiliza uma estratégia CSS para lidar com problemas de hidratação visíveis. Essa estratégia é implementada no arquivo `globals.css`.

```css
/* Estilos para ajudar na hidratação */
.client-rendered [data-hydration-fix] {
  visibility: visible !important;
}

/* Removendo a ocultação inicial para evitar problemas de layout */
/* [data-hydration-fix] {
  visibility: hidden;
} */

/* Garantindo que o layout principal seja exibido corretamente */
html, body {
  height: 100%;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

body > * {
  flex: 1;
}
```

Esta abordagem:

1. Inicialmente, os elementos com o atributo `data-hydration-fix` eram ocultados (comentado atualmente)
2. Quando o cliente está renderizado (classe `client-rendered` adicionada ao body), esses elementos são exibidos
3. O layout principal é configurado para ocupar toda a altura da tela

## Responsividade

O projeto utiliza os breakpoints do Tailwind CSS para implementar um design responsivo. Os principais breakpoints são:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

**Exemplo de uso**:
```tsx
<main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
  {/* Conteúdo */}
</main>
```

Neste exemplo, os itens são centralizados por padrão (`items-center`) e alinhados à esquerda em telas maiores que 640px (`sm:items-start`).

## Componentes Estilizados

### Botões

O projeto utiliza botões estilizados com Tailwind CSS. Exemplo:

```tsx
<a
  className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
  href="https://vercel.com/new"
  target="_blank"
  rel="noopener noreferrer"
>
  <Image
    className="dark:invert"
    src="/vercel.svg"
    alt="Vercel logomark"
    width={20}
    height={20}
  />
  Deploy now
</a>
```

### Links

Links estilizados com efeito hover:

```tsx
<a
  className="flex items-center gap-2 hover:underline hover:underline-offset-4"
  href="https://nextjs.org/learn"
  target="_blank"
  rel="noopener noreferrer"
>
  <Image
    aria-hidden
    src="/file.svg"
    alt="File icon"
    width={16}
    height={16}
  />
  Learn
</a>
```

## Melhores Práticas

1. **Use variáveis CSS para valores reutilizáveis**: Cores, fontes e outros valores que são usados em vários lugares devem ser definidos como variáveis CSS.

2. **Prefira classes utilitárias do Tailwind**: Use as classes utilitárias do Tailwind CSS sempre que possível, em vez de escrever CSS personalizado.

3. **Considere a responsividade desde o início**: Use os modificadores de breakpoint do Tailwind CSS para criar layouts responsivos.

4. **Mantenha a consistência**: Use as mesmas classes para elementos semelhantes em toda a aplicação.

5. **Evite estilos inline**: Prefira classes do Tailwind CSS ou variáveis CSS em vez de estilos inline.

6. **Considere a acessibilidade**: Certifique-se de que o contraste de cores é adequado e que os elementos interativos são facilmente identificáveis.

7. **Teste em diferentes dispositivos e navegadores**: Certifique-se de que os estilos funcionam corretamente em diferentes dispositivos e navegadores.

## Recursos Adicionais

- [Documentação do Tailwind CSS](https://tailwindcss.com/docs)
- [Documentação do Next.js sobre otimização de fontes](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [Guia de acessibilidade do Tailwind CSS](https://tailwindcss.com/docs/screen-readers)