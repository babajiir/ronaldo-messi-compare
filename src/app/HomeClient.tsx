"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import DetailedStatsModal from "@/components/DetailedStatsModal"

const overviewStats = [
  { label: "CAREER GOALS", cr7: "975", messi: "916" },
  { label: "CAREER ASSISTS", cr7: "261", messi: "414" },
  { label: "CAREER MATCHES", cr7: "1,327", messi: "1,158" },
  { label: "HAT-TRICKS", cr7: "66", messi: "61" },
  { label: "GOALS PER MATCH", cr7: "0.73", messi: "0.79" },
  { label: "BALLON D'OR", cr7: "5", messi: "8" },
  { label: "UCL GOALS", cr7: "140", messi: "129" },
  { label: "FREE KICK GOALS", cr7: "65", messi: "71" },
]

export default function HomeClient() {
  const [showDetailed, setShowDetailed] = useState(false)

  return (
    <div>
      {/* Hero Split */}
      <div className="relative h-[500px] flex">
        {/* Ronaldo Half */}
        <div
          className="w-1/2 relative overflow-hidden flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #1a0a0a 0%, #2d0a0a 50%, #1a0505 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: "radial-gradient(ellipse at center, #e53935 0%, transparent 70%)",
            }}
          />
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center"
          >
            <div
              className="display-title text-[80px] leading-none"
              style={{ color: "#e53935", textShadow: "0 0 60px rgba(229,57,53,0.3)" }}
            >
              RONALDO
            </div>
            <div className="mt-4 text-[13px] tracking-[0.3em] text-[#9e9e9e]" style={{ fontFamily: "Oswald, sans-serif" }}>
              PORTUGAL · CR7 · 5X BALLON D&apos;OR
            </div>
          </motion.div>
        </div>

        {/* VS Badge */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div
            className="w-16 h-16 flex items-center justify-center display-title text-[24px]"
            style={{
              background: "#ffd600",
              color: "#121212",
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          >
            VS
          </div>
        </div>

        {/* Messi Half */}
        <div
          className="w-1/2 relative overflow-hidden flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #0a1a12 0%, #0a2d1a 50%, #051a0f 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: "radial-gradient(ellipse at center, #42a5f5 0%, transparent 70%)",
            }}
          />
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center"
          >
            <div
              className="display-title text-[80px] leading-none"
              style={{ color: "#42a5f5", textShadow: "0 0 60px rgba(66,165,245,0.3)" }}
            >
              MESSI
            </div>
            <div className="mt-4 text-[13px] tracking-[0.3em] text-[#9e9e9e]" style={{ fontFamily: "Oswald, sans-serif" }}>
              ARGENTINA · LEO · 8X BALLON D&apos;OR
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tagline */}
      <div className="text-center py-8" style={{ borderBottom: "1px solid #2a2a2a" }}>
        <p
          className="text-[14px] tracking-[0.4em] text-[#757575]"
          style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase" }}
        >
          THE GREATEST DEBATE. SETTLED IN DATA.
        </p>
      </div>

      {/* Overview Stats */}
      <div className="max-w-[1400px] mx-auto px-4 py-12">
        <h2
          className="section-title text-center mb-10"
        >
          CAREER OVERVIEW
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {overviewStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="stat-card text-center"
            >
              <div
                className="text-[11px] tracking-[0.2em] text-[#9e9e9e] mb-4"
                style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase" }}
              >
                {stat.label}
              </div>
              <div className="flex items-center justify-center gap-3">
                <span className="display-title text-[28px]" style={{ color: "#e53935" }}>
                  {stat.cr7}
                </span>
                <span className="text-[11px] text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>VS</span>
                <span className="display-title text-[28px]" style={{ color: "#42a5f5" }}>
                  {stat.messi}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
          {[
            { label: "GOALS", href: "/goals" },
            { label: "TROPHIES", href: "/trophies" },
            { label: "ADVANCED STATS", href: "/advanced" },
            { label: "CLUB CAREER", href: "/club-career" },
            { label: "HEAT MAP", href: "/heat-map" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="pill pill-outline"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Detailed Stats Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowDetailed(true)}
            className="flex items-center gap-2 px-8 py-3 rounded-full display-title text-[13px] tracking-widest transition-all hover:scale-105"
            style={{
              background: "#ffd600",
              color: "#121212",
              fontFamily: "Oswald, sans-serif",
            }}
          >
            DETAILED STATS
            <span className="text-[18px] leading-none">⊕</span>
          </button>
        </div>
      </div>

      {/* Detailed Stats Modal */}
      <DetailedStatsModal open={showDetailed} onClose={() => setShowDetailed(false)} />
    </div>
  )
}
