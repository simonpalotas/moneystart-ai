"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Loader2, DollarSign, Clock, Wrench, Heart } from "lucide-react";
import { useRouter } from "next/navigation";

export default function GeneratePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    incomeGoal: "",
    timeAvailable: "1h",
    skills: "",
    interests: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // In a real app, we'd call the API here
    // For now, we'll just simulate it and redirect to results
    setTimeout(() => {
      // We'll pass the data via query params or state in a real app
      // For this MVP demo, we'll just go to results
      router.push("/results");
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pt-12 pb-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-4">Create Your Plan</h1>
        <p className="text-gray-400">Tell us about yourself and we&apos;ll generate a custom path to success.</p>
      </div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="space-y-8 p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Income Goal */}
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-gray-300 ml-1">
              <DollarSign className="w-4 h-4 mr-2 text-green-500" />
              Monthly Income Goal
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                required
                placeholder="2000"
                value={formData.incomeGoal}
                onChange={(e) => setFormData({ ...formData, incomeGoal: e.target.value })}
                className="w-full pl-8 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>
          </div>

          {/* Time Available */}
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-gray-300 ml-1">
              <Clock className="w-4 h-4 mr-2 text-blue-500" />
              Time Available (Daily)
            </label>
            <select
              value={formData.timeAvailable}
              onChange={(e) => setFormData({ ...formData, timeAvailable: e.target.value })}
              className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none cursor-pointer"
            >
              <option value="1h">1 hour or less</option>
              <option value="2h">2 hours</option>
              <option value="3h">3+ hours</option>
            </select>
          </div>
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-300 ml-1">
            <Wrench className="w-4 h-4 mr-2 text-indigo-500" />
            Your Skills
          </label>
          <textarea
            required
            placeholder="e.g. Graphic design, writing, social media, coding, sales..."
            value={formData.skills}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all min-h-[100px] resize-none"
          />
        </div>

        {/* Interests */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-medium text-gray-300 ml-1">
            <Heart className="w-4 h-4 mr-2 text-red-500" />
            Your Interests
          </label>
          <textarea
            required
            placeholder="e.g. Fitness, travel, gaming, finance, tech, cooking..."
            value={formData.interests}
            onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
            className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all min-h-[100px] resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full group relative flex items-center justify-center py-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg transition-all"
        >
          {loading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin mr-2" />
              Generating your plan...
            </>
          ) : (
            <>
              Generate My Plan
              <Sparkles className="ml-2 w-5 h-5 group-hover:scale-125 transition-transform" />
            </>
          )}
        </button>
      </motion.form>
    </div>
  );
}
