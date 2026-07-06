"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"

type PlayerFilter = "both" | "messi" | "cr7"
type StatKey = "goals" | "assists" | "shots" | "keyPasses"

interface ZonePoint {
  x: number
  y: number
  radius: number
  intensity: number
}

interface ZoneStat {
  goals: number
  assists: number
  shots: number
  keyPasses: number
}

const cr7HeatPoints: ZonePoint[] = [
  { x: 85, y: 30, radius: 28, intensity: 0.85 },
  { x: 72, y: 50, radius: 32, intensity: 0.95 },
  { x: 58, y: 50, radius: 38, intensity: 1.0 },
  { x: 45, y: 50, radius: 35, intensity: 0.90 },
  { x: 32, y: 35, radius: 30, intensity: 0.80 },
  { x: 25, y: 55, radius: 26, intensity: 0.75 },
  { x: 18, y: 50, radius: 22, intensity: 0.70 },
  { x: 12, y: 50, radius: 20, intensity: 0.65 },
  { x: 8, y: 50, radius: 16, intensity: 0.55 },
  { x: 85, y: 65, radius: 24, intensity: 0.70 },
  { x: 70, y: 70, radius: 26, intensity: 0.75 },
  { x: 55, y: 65, radius: 28, intensity: 0.80 },
  { x: 40, y: 60, radius: 24, intensity: 0.65 },
  { x: 30, y: 40, radius: 20, intensity: 0.60 },
  { x: 15, y: 45, radius: 18, intensity: 0.50 },
]

const messiHeatPoints: ZonePoint[] = [
  { x: 82, y: 25, radius: 26, intensity: 0.80 },
  { x: 75, y: 40, radius: 30, intensity: 0.90 },
  { x: 68, y: 50, radius: 36, intensity: 1.0 },
  { x: 55, y: 55, radius: 34, intensity: 0.92 },
  { x: 42, y: 60, radius: 28, intensity: 0.78 },
  { x: 30, y: 55, radius: 24, intensity: 0.65 },
  { x: 22, y: 48, radius: 20, intensity: 0.55 },
  { x: 15, y: 50, radius: 18, intensity: 0.45 },
  { x: 10, y: 50, radius: 14, intensity: 0.35 },
  { x: 80, y: 65, radius: 22, intensity: 0.70 },
  { x: 70, y: 70, radius: 24, intensity: 0.75 },
  { x: 60, y: 65, radius: 26, intensity: 0.80 },
  { x: 48, y: 58, radius: 22, intensity: 0.68 },
  { x: 35, y: 45, radius: 20, intensity: 0.60 },
  { x: 20, y: 42, radius: 16, intensity: 0.48 },
]

const zoneStats: Record<string, { cr7: ZoneStat; messi: ZoneStat }> = {
  "Right Wing": { cr7: { goals: 95, assists: 45, shots: 280, keyPasses: 65 }, messi: { goals: 35, assists: 25, shots: 90, keyPasses: 35 } },
  "Right Half-Space": { cr7: { goals: 85, assists: 30, shots: 240, keyPasses: 38 }, messi: { goals: 55, assists: 38, shots: 150, keyPasses: 48 } },
  "Central": { cr7: { goals: 120, assists: 18, shots: 340, keyPasses: 30 }, messi: { goals: 85, assists: 42, shots: 220, keyPasses: 60 } },
  "Left Half-Space": { cr7: { goals: 68, assists: 28, shots: 210, keyPasses: 42 }, messi: { goals: 110, assists: 65, shots: 280, keyPasses: 95 } },
  "Left Wing": { cr7: { goals: 45, assists: 32, shots: 180, keyPasses: 55 }, messi: { goals: 120, assists: 85, shots: 320, keyPasses: 120 } },
  "Right Box": { cr7: { goals: 105, assists: 15, shots: 180, keyPasses: 18 }, messi: { goals: 60, assists: 12, shots: 100, keyPasses: 14 } },
  "Right 6-Yard": { cr7: { goals: 90, assists: 8, shots: 110, keyPasses: 8 }, messi: { goals: 45, assists: 6, shots: 55, keyPasses: 7 } },
  "Penalty Spot": { cr7: { goals: 130, assists: 2, shots: 145, keyPasses: 3 }, messi: { goals: 90, assists: 3, shots: 100, keyPasses: 4 } },
  "Left 6-Yard": { cr7: { goals: 85, assists: 5, shots: 100, keyPasses: 5 }, messi: { goals: 70, assists: 5, shots: 85, keyPasses: 5 } },
  "Left Box": { cr7: { goals: 110, assists: 12, shots: 190, keyPasses: 15 }, messi: { goals: 95, assists: 18, shots: 160, keyPasses: 22 } },
}

const zoneNames = [
  "Left Wing", "Left Half-Space", "Central", "Right Half-Space", "Right Wing",
  "Left Box", "Left 6-Yard", "Penalty Spot", "Right 6-Yard", "Right Box",
]

export default function HeatMapClient() {
  const [player, setPlayer] = useState<PlayerFilter>("both")
  const [stat, setStat] = useState<StatKey>("goals")
  const [hoveredZone, setHoveredZone] = useState<string | null>(null)

  const renderHeatmap = useMemo(() => {
    const cr7Grad = (p: ZonePoint) =>
      `radial-gradient(circle ${p.radius}% at ${p.x}% ${p.y}%, rgba(229,57,53,${p.intensity * 0.7}) 0%, transparent 100%)`
    const messiGrad = (p: ZonePoint) =>
      `radial-gradient(circle ${p.radius}% at ${p.x}% ${p.y}%, rgba(66,165,245,${p.intensity * 0.7}) 0%, transparent 100%)`

    let gradients: string[] = []
    if (player === "cr7" || player === "both") {
      gradients = [...gradients, ...cr7HeatPoints.map(cr7Grad)]
    }
    if (player === "messi" || player === "both") {
      gradients = [...gradients, ...messiHeatPoints.map(messiGrad)]
    }
    return gradients.join(", ")
  }, [player])

  const statLabel = stat === "keyPasses" ? "KEY PASSES" : stat.toUpperCase()

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <h2 className="section-title text-center mb-4">PLAYMAKING HEAT MAP LAB</h2>
      <p className="text-center text-[12px] text-[#757575] mb-8">Goal locations across all competitive matches for club and country</p>

      {/* Player Filter */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {(["both", "cr7", "messi"] as PlayerFilter[]).map((p) => (
          <button
            key={p}
            onClick={() => setPlayer(p)}
            className="px-5 py-2 text-[11px] tracking-widest rounded transition-colors"
            style={{
              fontFamily: "Oswald, sans-serif",
              textTransform: "uppercase",
              background: player === p ? "#ffd600" : "transparent",
              color: player === p ? "#121212" : "#9e9e9e",
              border: `1px solid ${player === p ? "#ffd600" : "#2a2a2a"}`,
            }}
          >
            {p === "both" ? "BOTH" : p === "cr7" ? "RONALDO" : "MESSI"}
          </button>
        ))}
      </div>

      {/* Stat Filter */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {(["goals", "assists", "shots", "keyPasses"] as StatKey[]).map((s) => (
          <button
            key={s}
            onClick={() => setStat(s)}
            className="px-4 py-1.5 text-[10px] tracking-widest rounded transition-colors"
            style={{
              fontFamily: "Oswald, sans-serif",
              textTransform: "uppercase",
              background: stat === s ? "#333" : "transparent",
              color: stat === s ? "#ffd600" : "#9e9e9e",
              border: `1px solid ${stat === s ? "#444" : "#2a2a2a"}`,
            }}
          >
            {s === "keyPasses" ? "KEY PASSES" : s.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Pitch with Heatmap Overlay */}
      <div className="max-w-[800px] mx-auto mb-8">
        <div
          className="relative rounded-lg overflow-hidden"
          style={{ background: "#0a1a0a", border: "2px solid #1e5c1e" }}
        >
          {/* Pitch background with markings */}
          <div className="relative" style={{ paddingBottom: "62%" }}>
            {/* Heatmap overlay */}
            <div
              className="absolute inset-0 z-10 transition-all duration-500"
              style={{ background: renderHeatmap, mixBlendMode: "screen" }}
            />

            {/* Pitch markings SVG */}
            <svg className="absolute inset-0 w-full h-full z-20" viewBox="0 0 100 62" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer border */}
              <rect x="1" y="1" width="98" height="60" stroke="#2a5a2a" strokeWidth="0.5" />
              {/* Center line */}
              <line x1="50" y1="1" x2="50" y2="61" stroke="#2a5a2a" strokeWidth="0.3" />
              {/* Center circle */}
              <circle cx="50" cy="31" r="9.15" stroke="#2a5a2a" strokeWidth="0.3" />
              <circle cx="50" cy="31" r="0.5" fill="#2a5a2a" />
              {/* Left penalty area */}
              <rect x="1" y="13.85" width="16.5" height="34.3" stroke="#2a5a2a" strokeWidth="0.3" />
              {/* Left 6-yard box */}
              <rect x="1" y="21.85" width="5.5" height="18.3" stroke="#2a5a2a" strokeWidth="0.3" />
              {/* Left penalty spot */}
              <circle cx="11" cy="31" r="0.4" fill="#2a5a2a" />
              {/* Left penalty arc */}
              <path d="M 16.5 22.5 A 9.15 9.15 0 0 1 16.5 39.5" stroke="#2a5a2a" strokeWidth="0.3" fill="none" />
              {/* Right penalty area */}
              <rect x="82.5" y="13.85" width="16.5" height="34.3" stroke="#2a5a2a" strokeWidth="0.3" />
              {/* Right 6-yard box */}
              <rect x="93.5" y="21.85" width="5.5" height="18.3" stroke="#2a5a2a" strokeWidth="0.3" />
              {/* Right penalty spot */}
              <circle cx="89" cy="31" r="0.4" fill="#2a5a2a" />
              {/* Right penalty arc */}
              <path d="M 83.5 22.5 A 9.15 9.15 0 0 0 83.5 39.5" stroke="#2a5a2a" strokeWidth="0.3" fill="none" />
              {/* Corner arcs */}
              <path d="M 1 3 A 2 2 0 0 1 3 1" stroke="#2a5a2a" strokeWidth="0.3" fill="none" />
              <path d="M 97 1 A 2 2 0 0 1 99 3" stroke="#2a5a2a" strokeWidth="0.3" fill="none" />
              <path d="M 1 59 A 2 2 0 0 0 3 61" stroke="#2a5a2a" strokeWidth="0.3" fill="none" />
              <path d="M 97 61 A 2 2 0 0 0 99 59" stroke="#2a5a2a" strokeWidth="0.3" fill="none" />
            </svg>

            {/* Interactive zone labels */}
            <div className="absolute inset-0 z-30 grid grid-cols-5 grid-rows-2 gap-0">
              {zoneNames.map((name) => {
                const stats = zoneStats[name]
                const val = player === "messi" ? stats.messi[stat] : player === "cr7" ? stats.cr7[stat] : stats.messi[stat] + stats.cr7[stat]
                const isHovered = hoveredZone === name
                return (
                  <button
                    key={name}
                    onMouseEnter={() => setHoveredZone(name)}
                    onMouseLeave={() => setHoveredZone(null)}
                    className="flex flex-col items-center justify-center cursor-pointer transition-all duration-200"
                    style={{
                      background: isHovered ? "rgba(255,214,0,0.08)" : "transparent",
                    }}
                  >
                    <span
                      className="text-[8px] md:text-[10px] font-bold leading-tight text-center transition-all duration-200"
                      style={{
                        fontFamily: "Oswald, sans-serif",
                        color: isHovered ? "#ffd600" : "rgba(255,255,255,0.5)",
                        textShadow: isHovered ? "0 0 8px rgba(255,214,0,0.5)" : "none",
                      }}
                    >
                      {name}
                    </span>
                    <span
                      className="text-[9px] md:text-[11px] font-bold mt-0.5 transition-all duration-200"
                      style={{
                        fontFamily: "Oswald, sans-serif",
                        color: isHovered ? "#ffd600" : "rgba(255,255,255,0.35)",
                      }}
                    >
                      {val}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 py-3 px-4" style={{ background: "#0d220d", borderTop: "1px solid #1e3a1e" }}>
            {(player === "cr7" || player === "both") && (
              <div className="flex items-center gap-2 text-[10px]" style={{ fontFamily: "Oswald, sans-serif" }}>
                <div className="w-3 h-3 rounded-full" style={{ background: "rgba(229,57,53,0.7)" }} />
                <span style={{ color: "#e53935" }}>RONALDO</span>
              </div>
            )}
            {(player === "messi" || player === "both") && (
              <div className="flex items-center gap-2 text-[10px]" style={{ fontFamily: "Oswald, sans-serif" }}>
                <div className="w-3 h-3 rounded-full" style={{ background: "rgba(66,165,245,0.7)" }} />
                <span style={{ color: "#42a5f5" }}>MESSI</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-[10px]" style={{ fontFamily: "Oswald, sans-serif" }}>
              <span style={{ color: "#757575" }}>|</span>
              <span style={{ color: "#757575" }}>STAT: {statLabel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Zone Comparison Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8 max-w-[800px] mx-auto">
        <motion.div
          key={`cr7-${stat}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#e53935] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>CRISTIANO RONALDO</div>
          <div className="text-[10px] text-[#555] mb-3" style={{ fontFamily: "Oswald, sans-serif" }}>CAREER TOTALS</div>
          <div className="display-title text-[48px]" style={{ color: "#e53935" }}>
            {Object.values(zoneStats).reduce((a, z) => a + z.cr7[stat], 0)}
          </div>
          <div className="text-[10px] text-[#555] mt-1" style={{ fontFamily: "Oswald, sans-serif" }}>{statLabel}</div>
        </motion.div>

        <motion.div
          key={`messi-${stat}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#42a5f5] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>LIONEL MESSI</div>
          <div className="text-[10px] text-[#555] mb-3" style={{ fontFamily: "Oswald, sans-serif" }}>CAREER TOTALS</div>
          <div className="display-title text-[48px]" style={{ color: "#42a5f5" }}>
            {Object.values(zoneStats).reduce((a, z) => a + z.messi[stat], 0)}
          </div>
          <div className="text-[10px] text-[#555] mt-1" style={{ fontFamily: "Oswald, sans-serif" }}>{statLabel}</div>
        </motion.div>
      </div>

      {/* All Zones Table */}
      <div className="stat-card max-w-[800px] mx-auto">
        <h3 className="text-[14px] font-bold tracking-wide mb-4" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          ALL ZONES BREAKDOWN
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr style={{ fontFamily: "Oswald, sans-serif", color: "#9e9e9e", fontSize: "10px", letterSpacing: "0.1em" }}>
                <th className="text-left py-2">ZONE</th>
                <th className="text-right py-2" style={{ color: "#e53935" }}>CR7</th>
                <th className="text-right py-2" style={{ color: "#42a5f5" }}>MESSI</th>
                <th className="text-right py-2">LEADER</th>
              </tr>
            </thead>
            <tbody>
              {zoneNames.map((z) => {
                const cr7Val = zoneStats[z].cr7[stat]
                const messiVal = zoneStats[z].messi[stat]
                const isHovered = hoveredZone === z
                return (
                  <tr
                    key={z}
                    className="cursor-pointer transition-colors"
                    style={{
                      borderBottom: "1px solid #252525",
                      background: isHovered ? "#1e1e1e" : "transparent",
                    }}
                    onMouseEnter={() => setHoveredZone(z)}
                    onMouseLeave={() => setHoveredZone(null)}
                  >
                    <td className="py-2 text-[#ccc]">{z}</td>
                    <td className="text-right py-2" style={{ color: cr7Val >= messiVal ? "#e53935" : "#9e9e9e" }}>{cr7Val}</td>
                    <td className="text-right py-2" style={{ color: messiVal >= cr7Val ? "#42a5f5" : "#9e9e9e" }}>{messiVal}</td>
                    <td className="text-right py-2">
                      <div
                        className="inline-block w-2 h-2 rounded-full"
                        style={{ background: cr7Val > messiVal ? "#e53935" : messiVal > cr7Val ? "#42a5f5" : "#9e9e9e" }}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
