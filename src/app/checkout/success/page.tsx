"use client";

import Link from "next/link";
import { useWorkspaceStore } from "@/store/workspace-store";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CheckoutSuccessPage() {
  const { clearCanvas } = useWorkspaceStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Kosongkan kanvas setelah sukses pesan agar kalau kembali kanvasnya sudah bersih
    clearCanvas();
  }, [clearCanvas]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-page flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center border border-gray-100"
      >
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h1 className="text-3xl font-extrabold text-[#0f172a] mb-2 tracking-tight">Payment Verified</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Your Desent Workspace request is confirmed. Our team will prepare your setup and deliver it straight to your villa in Bali.
        </p>

        <div className="space-y-3">
          <Link href="/" className="btn-primary w-full block py-4 text-sm tracking-wide shadow-lg">
            Design Another Workspace
          </Link>
        </div>
        
        <p className="mt-8 text-xs text-gray-400">
          This is a mock transaction page for the Desent Developer Assessment.
        </p>
      </motion.div>
    </div>
  );
}
