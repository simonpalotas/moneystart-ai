"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, Lightbulb, Rocket, ArrowLeft, Download, Share2 } from "lucide-react";
import Link from "next/link";

interface DailyStep {
  day: string;
  task: string;
  detail: string;
}

interface PlanData {
  id: string;
  method: string;
  description: string;
  dailySteps: DailyStep[];
  topActions: string[];
}

export default function ResultsPage() {
  const [result, setResult] = useState<PlanData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("moneystart_last_plan");
    if (stored) {
      try {
        setResult(JSON.parse(stored));
      } catch {
        setError("Failed to load plan data");
      }
    } else {
      setError("No plan found. Please generate a plan first.");
    }
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-12 pb-24 text-center">
        <div className="p-8 rounded-3xl border border-red-500/20 bg-red-500/10">
          <p className="text-red-400 mb-4">{error}</p>
          <Link href="/generate" className="text-blue-400 hover:text-blue-300 font-medium">
            ← Go to Generate Page
          </Link>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-12 pb-24 text-center">
        <div className="p-8 rounded-3xl border border-white/10 bg-white/5">
          <p className="text-gray-400">Loading your plan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 pt-12 pb-24">
      <div className="flex items-center justify-between mb-8">
        <Link href="/generate" className="flex items-center text-sm text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Edit Input
        </Link>
        <div className="flex gap-2">
          <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        {/* Recommended Method Card */}
        <motion.div variants={item} className="p-8 rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 backdrop-blur-xl">
          <div className="flex items-start justify-between">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30 mb-4 inline-block">
                Recommended Method
              </span>
              <h1 className="text-3xl font-extrabold mb-4">{result.method}</h1>
              <p className="text-gray-300 leading-relaxed max-w-3xl">
                {result.description}
              </p>
            </div>
            <div className="hidden md:block p-4 rounded-2xl bg-blue-600/20 border border-blue-500/30">
              <Rocket className="w-12 h-12 text-blue-400" />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Step-by-Step Plan */}
          <motion.div variants={item} className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold flex items-center mb-6">
              <Calendar className="w-5 h-5 mr-2 text-indigo-400" />
              Your 14-Day Roadmap
            </h2>
            <div className="space-y-4">
              {result.dailySteps.map((step, index) => (
                <div key={index} className="p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-xs font-bold text-indigo-400">
                      {index + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider">{step.day}</span>
                        <h3 className="font-bold">{step.task}</h3>
                      </div>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* First 3 Actions */}
          <motion.div variants={item} className="space-y-6">
            <div className="p-8 rounded-3xl border border-green-500/20 bg-green-500/5 sticky top-24">
              <h2 className="text-xl font-bold flex items-center mb-6">
                <Lightbulb className="w-5 h-5 mr-2 text-green-400" />
                First 3 Actions
              </h2>
              <div className="space-y-6">
                {result.topActions.map((action, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm font-medium text-gray-200">{action}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-green-900/20">
                Mark as Started
              </button>
            </div>
            
            <div className="p-6 rounded-2xl border border-white/5 bg-white/5 text-center">
              <p className="text-xs text-gray-500 mb-4">Want a more detailed, day-by-day coaching?</p>
              <Link href="/dashboard" className="text-sm font-bold text-blue-400 hover:text-blue-300">
                Upgrade to Premium →
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
