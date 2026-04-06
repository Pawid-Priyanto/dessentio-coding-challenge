"use client";

import { useEffect } from "react";
import CheckoutModal from "@/components/checkout/CheckoutModal";
import Header from "@/components/layout/Header";
import InteractiveCanvas from "@/components/builder/InteractiveCanvas";
import { useWorkspaceStore } from "@/store/workspace-store";

export default function Home() {
  const { lastAction, clearLastAction } = useWorkspaceStore();

  useEffect(() => {
    if (lastAction) {
      const timer = setTimeout(() => {
        clearLastAction();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [lastAction, clearLastAction]);

  return (
    <div className="min-h-screen bg-page flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-none p-0 overflow-hidden relative">
        {/* Full Screen Visual Builder */}
        <InteractiveCanvas />
      </main>

      <CheckoutModal />
    </div>
  );
}
