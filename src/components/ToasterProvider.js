"use client";

import { useEffect, useState } from "react";
import { Toaster } from "sonner";

export default function ToasterProvider() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return <Toaster richColors={true} position="top-center" closeButton={true} />;
}
