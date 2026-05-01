"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, History, Plus, Crown, Settings, LogOut, ChevronRight } from "lucide-react";
import Link from "next/link";

interface SavedPlan {
  id: string;
  title: string;
  date: string;
  method: string;
  status: "In Progress" | "Completed";
}

export default function DashboardPage() {
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      const email = localStorage.getItem("moneystart_email");
      if (!email) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/plans?email=${encodeURIComponent(email)}`);
        if (response.ok) {
          const data = await response.json();
          setSavedPlans(data.plans || []);
          setIsPremium(data.isPremium || false);
        }
      } catch (err) {
        console.error("Failed to fetch plans:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("moneystart_email");
    window.location.href = "/";
  };

  const handleUpgrade = async () => {
    const email = localStorage.getItem("moneystart_email");
    if (!email) {
      window.location.href = "/auth";
      return;
    }

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Failed to create checkout session");
      }
    } catch (err) {
      console.error("Upgrade error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  const stats = {
    plansGenerated: savedPlans.length,
    activeGoals: savedPlans.filter(p => p.status === "In Progress").length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here are your generated money-making paths.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/generate"
            className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Plan
          </Link>
          <button className="flex items-center px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg font-medium transition-all">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar info */}
        <div className="space-y-6">
          {!isPremium && (
            <div className="p-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/5">
              <div className="flex items-center gap-2 mb-4">
                <Crown className="w-5 h-5 text-yellow-500" />
                <h2 className="font-bold text-yellow-500">Premium</h2>
              </div>
              <p className="text-sm text-gray-400 mb-4">
                Unlock advanced AI models, unlimited plan generation, and 1-on-1 expert coaching.
              </p>
              <button 
                onClick={handleUpgrade}
                className="w-full py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-yellow-900/20"
              >
                Upgrade Now
              </button>
            </div>
          )}

          {isPremium && (
            <div className="p-6 rounded-2xl border border-green-500/20 bg-green-500/5">
              <div className="flex items-center gap-2 mb-4">
                <Crown className="w-5 h-5 text-green-500" />
                <h2 className="font-bold text-green-500">Premium Active</h2>
              </div>
              <p className="text-sm text-gray-400">
                You have unlimited access to all features.
              </p>
            </div>
          )}

          <div className="p-6 rounded-2xl border border-white/5 bg-white/5">
            <h3 className="font-bold mb-4 flex items-center">
              <History className="w-4 h-4 mr-2 text-blue-400" />
              Quick Stats
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Plans Generated</span>
                <span className="text-sm font-bold">{stats.plansGenerated}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Active Goals</span>
                <span className="text-sm font-bold">{stats.activeGoals}</span>
              </div>
            </div>
          </div>

          <button 
            onClick={handleLogout}
            className="flex items-center text-sm text-red-400 hover:text-red-300 transition-colors ml-1"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </button>
        </div>

        {/* Main content */}
        <div className="lg:col-span-3 space-y-6">
          <h2 className="text-xl font-bold mb-4">Saved Plans</h2>
          
          {loading ? (
            <div className="p-12 rounded-2xl border border-white/5 bg-white/5 text-center">
              <p className="text-gray-500">Loading plans...</p>
            </div>
          ) : savedPlans.length === 0 ? (
            <div className="p-12 rounded-2xl border border-white/5 bg-white/5 text-center">
              <Sparkles className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No plans yet. Generate your first one!</p>
              <Link
                href="/generate"
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                ← Create a Plan
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {savedPlans.map((plan) => (
                <motion.div
                  key={plan.id}
                  whileHover={{ x: 4 }}
                  className="p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                        <Sparkles className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors">{plan.title}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-gray-500">{plan.date}</span>
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/10">
                            {plan.method}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-xs font-bold ${plan.status === 'Completed' ? 'text-green-500' : 'text-blue-400'}`}>
                        {plan.status}
                      </span>
                      <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <Link 
                href="/generate"
                className="p-12 rounded-2xl border-2 border-dashed border-white/5 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all text-center group block"
              >
                <Plus className="w-8 h-8 text-gray-600 mx-auto mb-2 group-hover:text-blue-400 transition-colors" />
                <p className="text-gray-500 group-hover:text-gray-300 font-medium">Create another plan</p>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
