"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Target, Zap, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
              <Sparkles className="w-3 h-3 mr-1" />
              Powered by Advanced AI
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
              Start Making Money <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                Online with AI
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-10">
              Get a personalized, step-by-step plan to launch your online business based on your skills, 
              interests, and goals. No more guesswork.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/generate"
                className="group relative flex items-center justify-center px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Generate My Plan
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <FeatureCard
              icon={<Target className="w-8 h-8 text-blue-400" />}
              title="Tailored Strategy"
              description="Plans built specifically for your skills and available time."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8 text-indigo-400" />}
              title="Fast Execution"
              description="7-14 day action plans to get you up and running quickly."
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8 text-purple-400" />}
              title="Proven Methods"
              description="Focused on high-potential online income streams."
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm hover:border-blue-500/50 transition-colors group text-left">
      <div className="mb-4 p-3 rounded-lg bg-black/40 w-fit group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}
