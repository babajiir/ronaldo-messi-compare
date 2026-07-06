"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"

type Stage = "ucl" | "finals"

export default function ClutchClient() {
  const [stage, setStage] = useState<Stage>("ucl")

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <span
            className="px-3 py-1 rounded text-[10px] tracking-widest font-bold"
            style={{ background: "#e53935", color: "#fff", fontFamily: "Oswald, sans-serif" }}
          >
            LIVE DATA
          </span>
          <span className="text-[11px] tracking-[0.2em] text-[#757575]" style={{ fontFamily: "Oswald, sans-serif" }}>
            STAGE: HIGH_STAKES_ANALYSIS
          </span>
        </div>
        <h1 className="display-title text-[42px] md:text-[56px] leading-none mb-3">
          THE CLUTCH FACTOR
        </h1>
        <p className="text-[13px] text-[#757575] max-w-[600px] leading-relaxed mb-6">
          Quantifying Impact when the stakes are highest. A comparative surgical breakdown of big-game dominance, final-minute deciders, and head-to-head mastery.
        </p>
        <div className="flex gap-2">
          {([
            { key: "ucl" as Stage, label: "UCL KNOCKOUTS", icon: "⚡" },
            { key: "finals" as Stage, label: "INT. FINALS", icon: "🏆" },
          ]).map((s) => (
            <button
              key={s.key}
              onClick={() => setStage(s.key)}
              className="flex items-center gap-2 px-5 py-2.5 rounded text-[11px] tracking-widest transition-colors"
              style={{
                fontFamily: "Oswald, sans-serif",
                textTransform: "uppercase",
                background: stage === s.key ? "#ffd600" : "#1a1a1a",
                color: stage === s.key ? "#121212" : "#9e9e9e",
                border: `1px solid ${stage === s.key ? "#ffd600" : "#2a2a2a"}`,
              }}
            >
              <span>{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* The Pressure Gauge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="stat-card mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[11px] font-bold px-2 py-0.5 rounded" style={{ background: "#ffd600", color: "#121212", fontFamily: "Oswald, sans-serif" }}>
            10
          </span>
          <h3 className="display-title text-[22px]">THE PRESSURE GAUGE</h3>
        </div>
        <p className="text-[12px] text-[#757575] mb-6">
          Goals &amp; Assists contribution after the 85th minute in match-winning scenarios.
        </p>

        <div className="grid grid-cols-2 gap-6">
          {/* Messi */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="display-title text-[16px]" style={{ color: "#42a5f5" }}>L. MESSI</span>
              <span className="text-[12px] font-bold" style={{ color: "#42a5f5", fontFamily: "Oswald, sans-serif" }}>
                {stage === "ucl" ? "42%" : "45%"} IMPACT RATIO
              </span>
            </div>
            <div className="h-[6px] rounded-full overflow-hidden mb-3" style={{ background: "#252525" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: stage === "ucl" ? "42%" : "45%" }}
                transition={{ duration: 1 }}
                className="h-full rounded-full"
                style={{ background: "#42a5f5" }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "GOALS", val: stage === "ucl" ? "18" : "12" },
                { label: "ASSISTS", val: stage === "ucl" ? "6" : "4" },
                { label: "MATCH WINNERS", val: stage === "ucl" ? "12" : "8" },
              ].map((s) => (
                <div key={s.label} className="rounded p-2 text-center" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                  <div className="text-[8px] tracking-widest text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>{s.label}</div>
                  <div className="display-title text-[18px] text-white">{s.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Ronaldo */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="display-title text-[16px]" style={{ color: "#e53935" }}>C. RONALDO</span>
              <span className="text-[12px] font-bold" style={{ color: "#e53935", fontFamily: "Oswald, sans-serif" }}>
                {stage === "ucl" ? "52%" : "55%"} IMPACT RATIO
              </span>
            </div>
            <div className="h-[6px] rounded-full overflow-hidden mb-3" style={{ background: "#252525" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: stage === "ucl" ? "52%" : "55%" }}
                transition={{ duration: 1 }}
                className="h-full rounded-full"
                style={{ background: "#e53935" }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "GOALS", val: stage === "ucl" ? "23" : "19" },
                { label: "ASSISTS", val: stage === "ucl" ? "6" : "3" },
                { label: "MATCH WINNERS", val: stage === "ucl" ? "19" : "14" },
              ].map((s) => (
                <div key={s.label} className="rounded p-2 text-center" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                  <div className="text-[8px] tracking-widest text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>{s.label}</div>
                  <div className="display-title text-[18px] text-white">{s.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* El Clásico + Stats Table */}
      <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 mb-8">
        {/* El Clásico Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card flex flex-col items-center justify-center text-center relative overflow-hidden"
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-[4px]"
            style={{ background: "#ffd600" }}
          />
          <h2 className="display-title text-[42px] leading-none mb-1">EL</h2>
          <h2 className="display-title text-[42px] leading-none mb-3">CLÁSICO</h2>
          <div className="text-[10px] tracking-[0.3em] text-[#757575] mb-6" style={{ fontFamily: "Oswald, sans-serif" }}>
            THE ULTIMATE CRUCIBLE
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div>
              <div className="display-title text-[32px]" style={{ color: "#42a5f5" }}>15</div>
              <div className="text-[9px] tracking-widest text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>WINS</div>
            </div>
            <div className="px-3 py-1 rounded" style={{ background: "#252525", border: "1px solid #333" }}>
              <div className="display-title text-[16px] text-white">36</div>
              <div className="text-[8px] tracking-widest text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>TOTAL MEETINGS</div>
            </div>
            <div>
              <div className="display-title text-[32px]" style={{ color: "#e53935" }}>11</div>
              <div className="text-[9px] tracking-widest text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>WINS</div>
            </div>
          </div>
          <div className="px-4 py-3 rounded text-[11px] text-[#9e9e9e] italic leading-relaxed" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
            &ldquo;Individual brilliance often decided these 36 legendary fixtures, defining an era of football history.&rdquo;
          </div>
        </motion.div>

        {/* Stats Table */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card"
        >
          <div className="grid grid-cols-3 text-[10px] tracking-widest py-3 px-4" style={{ fontFamily: "Oswald, sans-serif", color: "#757575", borderBottom: "1px solid #2a2a2a" }}>
            <div>METRIC</div>
            <div className="text-center" style={{ color: "#42a5f5" }}>MESSI</div>
            <div className="text-center" style={{ color: "#e53935" }}>RONALDO</div>
          </div>
          {[
            { metric: "TOTAL GOALS", messi: "26", cr7: "18", leader: "messi" },
            { metric: "TOTAL ASSISTS", messi: "14", cr7: "1", leader: "messi" },
            { metric: "HAT-TRICKS", messi: "2", cr7: "0", leader: "messi" },
            { metric: "G/A PER GAME", messi: "1.11", cr7: "0.63", leader: "messi" },
            { metric: "BIG CHANCES CREATED", messi: "21", cr7: "4", leader: "messi" },
          ].map((row, i) => (
            <div
              key={row.metric}
              className="grid grid-cols-3 text-[13px] py-3 px-4 items-center"
              style={{ borderBottom: "1px solid #252525", background: i % 2 === 0 ? "#1a1a1a" : "transparent" }}
            >
              <div className="text-[#ccc]">{row.metric}</div>
              <div className="text-center display-title" style={{ color: row.leader === "messi" ? "#42a5f5" : "#9e9e9e" }}>
                {row.messi}
              </div>
              <div className="text-center display-title" style={{ color: row.leader === "cr7" ? "#e53935" : "#9e9e9e" }}>
                {row.cr7}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* 4 Achievement Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          {
            icon: "🏆",
            title: "MASTER OF FINALS",
            value: "34 Trophies",
            desc: "Lionel Messi - Most major titles won in high-stakes competition.",
            color: "#ffd600",
          },
          {
            icon: "⭐",
            title: "UCL SPECIALIST",
            value: "67 KO Goals",
            desc: "Cristiano Ronaldo - Absolute dominance in Champions League knockouts.",
            color: "#ffd600",
          },
          {
            icon: "❄️",
            title: "ICE IN VEINS",
            value: "90+ Min King",
            desc: "Cristiano Ronaldo - Most goals scored in the final 5 minutes of games.",
            color: "#ffd600",
          },
          {
            icon: "🏅",
            title: "FINALS MVP",
            value: "26 MOTM",
            desc: "Lionel Messi - Highest number of Man of the Match awards in finals.",
            color: "#ffd600",
          },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-card text-center relative overflow-hidden"
          >
            <div className="text-[32px] mb-2">{card.icon}</div>
            <div
              className="inline-block px-3 py-1 rounded text-[9px] tracking-widest font-bold mb-3"
              style={{ background: `${card.color}20`, color: card.color, fontFamily: "Oswald, sans-serif", border: `1px solid ${card.color}40` }}
            >
              {card.title}
            </div>
            <div className="display-title text-[22px] text-white mb-2">{card.value}</div>
            <p className="text-[10px] text-[#757575] leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Bottom Two Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* UCL Final Impact */}
        <Link href="/clutch/ucl-final">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="stat-card relative overflow-hidden cursor-pointer hover:border-[#42a5f5] transition-colors"
          style={{ minHeight: "280px" }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{ background: "linear-gradient(135deg, #1a3d1a 0%, #0a1a0f 100%)" }}
          />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="display-title text-[20px]">UCL FINAL<br />IMPACT</h3>
              <div className="flex gap-1">
                <span className="px-2 py-0.5 rounded text-[8px] tracking-widest" style={{ background: "#252525", color: "#42a5f5", fontFamily: "Oswald, sans-serif" }}>
                  HISTORICAL DATA
                </span>
                <span className="px-2 py-0.5 rounded text-[8px] tracking-widest" style={{ background: "#42a5f520", color: "#42a5f5", fontFamily: "Oswald, sans-serif" }}>
                  SYNCED
                </span>
              </div>
            </div>
            <div
              className="rounded-lg mb-4 flex items-center justify-center overflow-hidden"
              style={{ background: "linear-gradient(135deg, #1a3d1a 0%, #0d2615 100%)", height: "120px", border: "1px solid #2a4a2a" }}
            >
              <div className="text-center">
                <div className="text-[40px] mb-1">⚽</div>
                <div className="text-[10px] text-[#757575]" style={{ fontFamily: "Oswald, sans-serif" }}>STADIUM PRESENCE</div>
              </div>
            </div>
            <p className="text-[11px] text-[#757575]">Positional influence in major European finals.</p>
          </div>
        </motion.div>
        </Link>

        {/* International Finals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="stat-card relative overflow-hidden"
          style={{ minHeight: "280px" }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{ background: "linear-gradient(135deg, #1a1a3d 0%, #0f0a1a 100%)" }}
          />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="display-title text-[20px]">INTERNATIONAL FINALS</h3>
              <span className="px-2 py-0.5 rounded text-[8px] tracking-widest" style={{ background: "#e5393520", color: "#e53935", fontFamily: "Oswald, sans-serif" }}>
                V3.1 ENGINE
              </span>
            </div>
            <div
              className="rounded-lg mb-4 flex items-center justify-center overflow-hidden"
              style={{ background: "linear-gradient(135deg, #1a1a3d 0%, #15102a 100%)", height: "120px", border: "1px solid #2a2a4a" }}
            >
              <div className="text-center">
                <div className="text-[40px] mb-1">🌍</div>
                <div className="text-[10px] text-[#757575]" style={{ fontFamily: "Oswald, sans-serif" }}>NATIONAL HEROISM</div>
              </div>
            </div>
            <p className="text-[11px] text-[#757575]">WC &amp; Continental Final comparative breakdowns.</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
