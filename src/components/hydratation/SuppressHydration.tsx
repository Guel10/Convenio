'use client';


interface SuppressHydrationProps {
  children: React.ReactNode;
}

export default function SuppressHydration({ children }: SuppressHydrationProps) {
  return <div suppressHydrationWarning style={{ display: 'contents' }}>{children}</div>;
}