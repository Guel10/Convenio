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
