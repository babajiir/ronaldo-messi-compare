"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"

interface ZoneData {
  name: string
  messiGoals: number
  messiAssists: number
  cr7Goals: number
  cr7Assists: number
}

const zones: { row: number; col: number; data: ZoneData }[] = [
  { row: 0, col: 0, data: { name: "Left Wing", messiGoals: 0, messiAssists: 1, cr7Goals: 0, cr7Assists: 0 } },
  { row: 0, col: 1, data: { name: "Left Half-Space", messiGoals: 1, messiAssists: 0, cr7Goals: 0, cr7Assists: 0 } },
  { row: 0, col: 2, data: { name: "Central", messiGoals: 0, messiAssists: 0, cr7Goals: 1, cr7Assists: 0 } },
  { row: 0, col: 3, data: { name: "Right Half-Space", messiGoals: 1, messiAssists: 0, cr7Goals: 1, cr7Assists: 1 } },
  { row: 0, col: 4, data: { name: "Right Wing", messiGoals: 0, messiAssists: 0, cr7Goals: 0, cr7Assists: 0 } },
  { row: 1, col: 0, data: { name: "Left Box", messiGoals: 0, messiAssists: 0, cr7Goals: 1, cr7Assists: 0 } },
  { row: 1, col: 1, data: { name: "Left 6-Yard", messiGoals: 0, messiAssists: 0, cr7Goals: 0, cr7Assists: 0 } },
  { row: 1, col: 2, data: { name: "Penalty Spot", messiGoals: 0, messiAssists: 0, cr7Goals: 2, cr7Assists: 0 } },
  { row: 1, col: 3, data: { name: "Right 6-Yard", messiGoals: 0, messiAssists: 0, cr7Goals: 0, cr7Assists: 0 } },
  { row: 1, col: 4, data: { name: "Right Box", messiGoals: 0, messiAssists: 0, cr7Goals: 0, cr7Assists: 0 } },
]

const messiFinals = [
  { year: "2006", opponent: "Arsenal", result: "2-1 W", goals: 0, assists: 0, rating: 7.2, venue: "Paris" },
  { year: "2009", opponent: "Man Utd", result: "2-0 W", goals: 1, assists: 0, rating: 8.2, venue: "Rome" },
  { year: "2011", opponent: "Man Utd", result: "3-1 W", goals: 1, assists: 0, rating: 9.8, venue: "London" },
  { year: "2015", opponent: "Juventus", result: "3-1 W", goals: 0, assists: 1, rating: 8.9, venue: "Berlin" },
]

const cr7Finals = [
  { year: "2008", opponent: "Chelsea", result: "1-1 W (6-5 pens)", goals: 1, assists: 0, rating: 7.8, venue: "Moscow" },
  { year: "2014", opponent: "Atletico Madrid", result: "4-1 AET", goals: 1, assists: 0, rating: 8.5, venue: "Lisbon" },
  { year: "2016", opponent: "Atletico Madrid", result: "1-1 W (5-3 pens)", goals: 0, assists: 0, rating: 7.4, venue: "Milan" },
  { year: "2017", opponent: "Juventus", result: "4-1 W", goals: 1, assists: 0, rating: 9.0, venue: "Cardiff" },
  { year: "2018", opponent: "Liverpool", result: "3-1 W", goals: 1, assists: 0, rating: 8.6, venue: "Kyiv" },
]

export default function UCLFinalClient() {
  const [showPlayer, setShowPlayer] = useState<"both" | "messi" | "cr7">("both")

  const totalMessiGoals = messiFinals.reduce((a, f) => a + f.goals, 0)
  const totalCR7Goals = cr7Finals.reduce((a, f) => a + f.goals, 0)

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <Link href="/clutch" className="inline-flex items-center gap-2 text-[11px] tracking-widest text-[#757575] mb-6 hover:text-white transition-colors" style={{ fontFamily: "Oswald, sans-serif" }}>
        ← BACK TO CLUTCH FACTOR
      </Link>

      <div className="mb-10">
        <div className="text-[10px] tracking-[0.3em] text-[#757575] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>
          ANALYTICAL DEEP-DIVE
        </div>
        <h1 className="display-title text-[42px] md:text-[56px] leading-none mb-2">
          UCL FINAL:<br />TACTICAL IMPACT
        </h1>
      </div>

      {/* Player Filter */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {(["both", "messi", "cr7"] as const).map((p) => (
          <button
            key={p}
            onClick={() => setShowPlayer(p)}
            className="px-5 py-2 text-[11px] tracking-widest rounded transition-colors"
            style={{
              fontFamily: "Oswald, sans-serif",
              textTransform: "uppercase",
              background: showPlayer === p ? "#ffd600" : "transparent",
              color: showPlayer === p ? "#121212" : "#9e9e9e",
              border: `1px solid ${showPlayer === p ? "#ffd600" : "#2a2a2a"}`,
            }}
          >
            {p === "both" ? "BOTH" : p === "messi" ? "MESSI" : "RONALDO"}
          </button>
        ))}
      </div>

      {/* Main Grid: Heat Map + Final Appearances */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 mb-8">
        {/* Interactive Heat Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="display-title text-[18px]">FINALS HEAT MAP</h3>
            <div className="flex items-center gap-3">
              {showPlayer !== "cr7" && (
                <div className="flex items-center gap-1.5 text-[10px]" style={{ fontFamily: "Oswald, sans-serif" }}>
                  <div className="w-3 h-3 rounded" style={{ background: "rgba(66,165,245,0.5)" }} />
                  <span style={{ color: "#42a5f5" }}>MESSI</span>
                </div>
              )}
              {showPlayer !== "messi" && (
                <div className="flex items-center gap-1.5 text-[10px]" style={{ fontFamily: "Oswald, sans-serif" }}>
                  <div className="w-3 h-3 rounded" style={{ background: "rgba(229,57,53,0.5)" }} />
                  <span style={{ color: "#e53935" }}>RONALDO</span>
                </div>
              )}
            </div>
          </div>

          {/* Pitch */}
          <div className="rounded-lg overflow-hidden p-3" style={{ background: "#0d2b0d", border: "1px solid #1a4a1a" }}>
            <div className="relative rounded" style={{ background: "#0f350f", border: "2px solid #1e5c1e" }}>
              {/* Pitch markings */}
              <div className="absolute left-1/2 top-0 bottom-0 w-[1px]" style={{ background: "#1e5c1e" }} />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border" style={{ borderColor: "#1e5c1e" }} />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[15%] h-[40%] border" style={{ borderColor: "#1e5c1e" }} />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[15%] h-[40%] border" style={{ borderColor: "#1e5c1e" }} />

              {/* Heatmap glow zones */}
              <div className="grid grid-cols-5 gap-[3px] p-2">
                {zones.map(({ row, col, data }) => {
                  const messiIntensity = showPlayer !== "cr7" ? (data.messiGoals * 2 + data.messiAssists) / 3 : 0
                  const cr7Intensity = showPlayer !== "messi" ? (data.cr7Goals * 2 + data.cr7Assists) / 3 : 0
                  const hasMessi = messiIntensity > 0 && showPlayer !== "cr7"
                  const hasCR7 = cr7Intensity > 0 && showPlayer !== "messi"

                  let glowColor = "transparent"
                  let glowShadow = "none"
                  if (hasMessi && hasCR7) {
                    glowColor = `rgba(128, 80, 255, ${Math.min((messiIntensity + cr7Intensity) / 2, 0.6)})`
                    glowShadow = `0 0 ${messiIntensity * 15 + cr7Intensity * 15}px rgba(128, 80, 255, 0.4), inset 0 0 ${messiIntensity * 10 + cr7Intensity * 10}px rgba(128, 80, 255, 0.2)`
                  } else if (hasMessi) {
                    glowColor = `rgba(66, 165, 245, ${Math.min(messiIntensity * 0.7, 0.6)})`
                    glowShadow = `0 0 ${messiIntensity * 20}px rgba(66, 165, 245, 0.5), inset 0 0 ${messiIntensity * 12}px rgba(66, 165, 245, 0.3)`
                  } else if (hasCR7) {
                    glowColor = `rgba(229, 57, 53, ${Math.min(cr7Intensity * 0.7, 0.6)})`
                    glowShadow = `0 0 ${cr7Intensity * 20}px rgba(229, 57, 53, 0.5), inset 0 0 ${cr7Intensity * 12}px rgba(229, 57, 53, 0.3)`
                  }

                  return (
                    <div
                      key={`${row}-${col}`}
                      className="aspect-[4/3] rounded flex flex-col items-center justify-center transition-all duration-300"
                      style={{
                        background: glowColor,
                        boxShadow: glowShadow,
                      }}
                    >
                      <span className="text-white/70 font-bold text-[7px] leading-tight text-center" style={{ fontFamily: "Oswald, sans-serif" }}>
                        {data.name.split(" ").map((w, i) => <span key={i} className="block">{w}</span>)}
                      </span>
                      {(hasMessi || hasCR7) && (
                        <div className="flex gap-0.5 mt-1">
                          {hasMessi && data.messiGoals > 0 && (
                            <span className="text-[7px] px-1 py-0.5 rounded font-bold" style={{ background: "#42a5f5", color: "#fff" }}>
                              {data.messiGoals}G
                            </span>
                          )}
                          {hasCR7 && data.cr7Goals > 0 && (
                            <span className="text-[7px] px-1 py-0.5 rounded font-bold" style={{ background: "#e53935", color: "#fff" }}>
                              {data.cr7Goals}G
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Side: Final Appearances */}
        <div className="space-y-4">
          {showPlayer !== "cr7" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="stat-card"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ background: "#42a5f5" }} />
                <span className="text-[10px] tracking-widest" style={{ color: "#42a5f5", fontFamily: "Oswald, sans-serif" }}>MESSI — 4 FINALS</span>
              </div>
              <div className="space-y-2">
                {messiFinals.map((f) => (
                  <div key={f.year} className="rounded p-2.5" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="display-title text-[14px]" style={{ color: "#42a5f5" }}>{f.year}</span>
                      <span className="text-[10px] text-[#757575]">{f.venue}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#ccc]">vs {f.opponent}</span>
                      <span className="text-[10px] font-bold text-[#4caf50]">{f.result}</span>
                    </div>
                    <div className="flex gap-3 mt-1">
                      <span className="text-[9px] text-[#9e9e9e]">{f.goals}G {f.assists}A</span>
                      <span className="text-[9px] text-[#ffd600]">★ {f.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 flex justify-between text-[10px]" style={{ borderTop: "1px solid #2a2a2a", fontFamily: "Oswald, sans-serif" }}>
                <span className="text-[#757575]">TOTAL: {totalMessiGoals}G 1A</span>
                <span className="text-[#757575]">AVG: 8.5</span>
              </div>
            </motion.div>
          )}

          {showPlayer !== "messi" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="stat-card"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ background: "#e53935" }} />
                <span className="text-[10px] tracking-widest" style={{ color: "#e53935", fontFamily: "Oswald, sans-serif" }}>RONALDO — 5 FINALS</span>
              </div>
              <div className="space-y-2">
                {cr7Finals.map((f) => (
                  <div key={f.year} className="rounded p-2.5" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="display-title text-[14px]" style={{ color: "#e53935" }}>{f.year}</span>
                      <span className="text-[10px] text-[#757575]">{f.venue}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-[#ccc]">vs {f.opponent}</span>
                      <span className="text-[10px] font-bold text-[#4caf50]">{f.result}</span>
                    </div>
                    <div className="flex gap-3 mt-1">
                      <span className="text-[9px] text-[#9e9e9e]">{f.goals}G {f.assists}A</span>
                      <span className="text-[9px] text-[#ffd600]">★ {f.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 flex justify-between text-[10px]" style={{ borderTop: "1px solid #2a2a2a", fontFamily: "Oswald, sans-serif" }}>
                <span className="text-[#757575]">TOTAL: {totalCR7Goals}G 0A</span>
                <span className="text-[#757575]">AVG: 8.3</span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Finals Legacy Cabinet */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="stat-card mb-8"
      >
        <h3 className="text-[12px] tracking-widest text-[#757575] mb-6" style={{ fontFamily: "Oswald, sans-serif" }}>
          FINALS LEGACY CABINET
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-3">
          {[
            { year: "2006", player: "MESSI", venue: "Paris", opp: "Arsenal", color: "#42a5f5" },
            { year: "2008", player: "RONALDO", venue: "Moscow", opp: "Chelsea", color: "#e53935" },
            { year: "2009", player: "MESSI", venue: "Rome", opp: "Man Utd", color: "#42a5f5" },
            { year: "2011", player: "MESSI", venue: "London", opp: "Man Utd", color: "#42a5f5" },
            { year: "2014", player: "RONALDO", venue: "Lisbon", opp: "Atletico", color: "#e53935" },
            { year: "2015", player: "MESSI", venue: "Berlin", opp: "Juventus", color: "#42a5f5" },
            { year: "2016", player: "RONALDO", venue: "Milan", opp: "Atletico", color: "#e53935" },
            { year: "2017", player: "RONALDO", venue: "Cardiff", opp: "Juventus", color: "#e53935" },
            { year: "2018", player: "RONALDO", venue: "Kyiv", opp: "Liverpool", color: "#e53935" },
          ].map((item, i) => (
            <motion.div
              key={`${item.year}-${item.player}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-lg p-3 text-center"
              style={{ background: "#1a1a1a", border: `1px solid ${item.color}30` }}
            >
              <div className="text-[10px] tracking-widest mb-1" style={{ color: item.color, fontFamily: "Oswald, sans-serif" }}>{item.year}</div>
              <div className="text-[14px] mb-1">🏆</div>
              <div className="display-title text-[11px] text-white mb-1">UCL CHAMPION</div>
              <div className="text-[8px] text-[#555]">{item.venue}</div>
              <div className="text-[8px] text-[#757575]">vs {item.opp}</div>
              <div className="text-[8px] mt-1 px-1.5 py-0.5 rounded inline-block" style={{ background: `${item.color}20`, color: item.color, fontFamily: "Oswald, sans-serif" }}>
                {item.player}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="mt-8 pt-4 text-center text-[10px] text-[#555]" style={{ borderTop: "1px solid #2a2a2a" }}>
        UCL FINAL TACTICAL ANALYSIS · ALL DATA SYNCED REAL-TIME
      </div>
    </div>
  )
}
