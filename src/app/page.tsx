import Link from "next/link";
import { Button } from "@/components/atoms/Button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      <main className="max-w-7xl mx-auto px-4 py-24 relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-medium">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              Real-time Analytics
            </div>
          </div>

          {/* Main heading */}
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Master Your{" "}
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Sales Data
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Powerful insights at your fingertips. Track, analyze, and optimize
            with interactive visualizations.
          </p>

          {/* CTA Button */}
          <Link href="/dashboard">
            <Button
              variant="primary"
              size="lg"
              className="mb-16 bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
            >
              Launch Dashboard
            </Button>
          </Link>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-20">
            <div className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-blue-400/50 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-4">📊</div>
              <h2 className="text-2xl font-semibold text-white mb-3">
                Interactive Charts
              </h2>
              <p className="text-blue-100">
                Switch between bar, line, and pie charts to visualize data in
                different ways.
              </p>
            </div>

            <div className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-indigo-400/50 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-2xl font-semibold text-white mb-3">
                Smart Filters
              </h2>
              <p className="text-blue-100">
                Set custom thresholds to focus on what matters most to your
                business.
              </p>
            </div>

            <div className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-4">⚡</div>
              <h2 className="text-2xl font-semibold text-white mb-3">
                Real-time Stats
              </h2>
              <p className="text-blue-100">
                Get instant insights on total sales, revenue, and key
                performance metrics.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
