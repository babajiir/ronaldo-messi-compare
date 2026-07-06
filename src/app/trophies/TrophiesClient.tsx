"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"

type Filter = "all" | "career" | "team" | "international"

interface Trophy {
  name: string
  cr7: number
  messi: number
  category: "career" | "team" | "international"
}

const trophies: Trophy[] = [
  { name: "Champions League", cr7: 5, messi: 4, category: "team" },
  { name: "League Title", cr7: 8, messi: 12, category: "team" },
  { name: "Domestic Cup", cr7: 2, messi: 8, category: "team" },
  { name: "Club World Cup", cr7: 4, messi: 3, category: "team" },
  { name: "Super Cup (UCL/UEFA)", cr7: 3, messi: 3, category: "team" },
  { name: "League Cup", cr7: 1, messi: 0, category: "team" },
  { name: "Super Cup (Domestic)", cr7: 3, messi: 8, category: "team" },
  { name: "Community Shield", cr7: 1, messi: 0, category: "team" },
  { name: "World Cup", cr7: 0, messi: 1, category: "international" },
  { name: "Copa America / Euros", cr7: 1, messi: 2, category: "international" },
  { name: "Nations League / Finalissima", cr7: 1, messi: 1, category: "international" },
  { name: "U-20 World Cup", cr7: 0, messi: 1, category: "international" },
  { name: "Olympic Medal", cr7: 0, messi: 1, category: "international" },
]

const allTrophies = {
  cr7: trophies.reduce((sum, t) => sum + t.cr7, 0),
  messi: trophies.reduce((sum, t) => sum + t.messi, 0),
}

export default function TrophiesClient() {
  const [filter, setFilter] = useState<Filter>("all")

  const filtered = filter === "all" ? trophies : trophies.filter((t) => t.category === filter)

  const cr7Total = filtered.reduce((s, t) => s + t.cr7, 0)
  const messiTotal = filtered.reduce((s, t) => s + t.messi, 0)

  const pieData = [
    { name: "CR7", value: cr7Total },
    { name: "MESSI", value: messiTotal },
  ]

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <h2 className="section-title text-center mb-10">TROPHIES</h2>

      {/* Filters */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {(["all", "career", "team", "international"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-5 py-2 text-[10px] tracking-widest rounded transition-colors"
            style={{
              fontFamily: "Oswald, sans-serif",
              textTransform: "uppercase",
              background: filter === f ? "#ffd600" : "transparent",
              color: filter === f ? "#121212" : "#9e9e9e",
              border: `1px solid ${filter === f ? "#ffd600" : "#2a2a2a"}`,
            }}
          >
            {f === "all" ? "ALL" : f === "career" ? "CAREER" : f === "team" ? "TEAM" : "INTERNATIONAL"}
          </button>
        ))}
      </div>

      {/* Totals + Pie */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#e53935] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>CRISTIANO RONALDO</div>
          <div className="display-title text-[56px]" style={{ color: "#e53935" }}>{cr7Total}</div>
          <div className="text-[10px] text-[#555]">TROPHIES</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="stat-card flex flex-col items-center justify-center"
        >
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" strokeWidth={0}>
                <Cell fill="#e53935" />
                <Cell fill="#42a5f5" />
              </Pie>
              <Tooltip
                contentStyle={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: 4, color: "#fff", fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2">
            <div className="flex items-center gap-1.5 text-[10px]">
              <div className="w-2 h-2 rounded-full" style={{ background: "#e53935" }} />
              <span style={{ color: "#e53935" }}>CR7: {cr7Total}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px]">
              <div className="w-2 h-2 rounded-full" style={{ background: "#42a5f5" }} />
              <span style={{ color: "#42a5f5" }}>MESSI: {messiTotal}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#42a5f5] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>LIONEL MESSI</div>
          <div className="display-title text-[56px]" style={{ color: "#42a5f5" }}>{messiTotal}</div>
          <div className="text-[10px] text-[#555]">TROPHIES</div>
        </motion.div>
      </div>

      {/* Trophy Table */}
      <div className="stat-card">
        <h3 className="text-[14px] font-bold tracking-wide mb-4" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          TROPHY BREAKDOWN
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr style={{ fontFamily: "Oswald, sans-serif", color: "#9e9e9e", fontSize: "10px", letterSpacing: "0.1em" }}>
                <th className="text-left py-2">TROPHY</th>
                <th className="text-center py-2">CR7</th>
                <th className="text-center py-2">MESSI</th>
                <th className="text-center py-2">LEADER</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t, i) => (
                <motion.tr
                  key={t.name}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  style={{ borderBottom: "1px solid #252525", background: i % 2 === 0 ? "#1a1a1a" : "transparent" }}
                >
                  <td className="py-2.5 text-[#ccc]">{t.name}</td>
                  <td className="text-center py-2.5" style={{ color: t.cr7 >= t.messi ? "#e53935" : "#9e9e9e" }}>
                    {t.cr7}
                  </td>
                  <td className="text-center py-2.5" style={{ color: t.messi >= t.cr7 ? "#42a5f5" : "#9e9e9e" }}>
                    {t.messi}
                  </td>
                  <td className="text-center py-2.5">
                    <div
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ background: t.cr7 > t.messi ? "#e53935" : t.messi > t.cr7 ? "#42a5f5" : "#9e9e9e" }}
                    />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
