"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-xl tracking-tight">MoneyStart AI</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/auth" className="text-sm font-medium hover:text-blue-400 transition-colors">
              Login
            </Link>
            <Link 
              href="/generate" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
