'use client';

import { useEffect, useState, Fragment } from 'react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Usando div com suppressHydrationWarning para evitar erros de hidratação
  // Quando não montado, renderiza um div invisível para manter o espaço
  return (
    <div suppressHydrationWarning style={{ display: 'contents' }}>
      {hasMounted ? children : <div style={{ visibility: 'hidden', height: '100%', width: '100%' }}></div>}
    </div>
  );
}