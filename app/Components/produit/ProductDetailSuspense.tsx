"use client";

import { Suspense, useEffect, useState } from "react";

function DelayedFallback({ fallback }: { fallback: React.ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShow(true);
    }, 250);

    return () => window.clearTimeout(timer);
  }, []);

  return show ? <>{fallback}</> : null;
}

export default function ProductDetailSuspense({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback: React.ReactNode;
}) {
  return (
    <Suspense fallback={<DelayedFallback fallback={fallback} />}>
      {children}
    </Suspense>
  );
}
