"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts"

type NationalTeam = "portugal" | "argentina"

const data = {
  portugal: {
    team: "PORTUGAL",
    caps: 227,
    goals: 143,
    goalsPerCap: "0.63",
    majorTrophies: ["EURO 2016", "Nations League 2019"],
    color: "#e53935",
    byTournament: [
      { tournament: "EURO", goals: 14 },
      { tournament: "WC Qualifying", goals: 41 },
      { tournament: "WC Finals", goals: 10 },
      { tournament: "Nations League", goals: 11 },
      { tournament: "Friendly", goals: 67 },
    ],
  },
  argentina: {
    team: "ARGENTINA",
    caps: 201,
    goals: 122,
    goalsPerCap: "0.61",
    majorTrophies: ["WORLD CUP 2022", "COPA AMERICA 2021", "FINALISSIMA 2022", "COPA AMERICA 2024"],
    color: "#42a5f5",
    byTournament: [
      { tournament: "WC Finals", goals: 18 },
      { tournament: "WC Qualifying", goals: 31 },
      { tournament: "Copa America", goals: 14 },
      { tournament: "Finalissima", goals: 1 },
      { tournament: "Friendly", goals: 58 },
    ],
  },
}

export default function InternationalClient() {
  const [team, setTeam] = useState<NationalTeam>("portugal")
  const d = data[team]

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <h2 className="section-title text-center mb-10">INTERNATIONAL CAREER</h2>

      {/* Toggle */}
      <div className="flex items-center justify-center gap-2 mb-10">
        {(["portugal", "argentina"] as NationalTeam[]).map((t) => (
          <button
            key={t}
            onClick={() => setTeam(t)}
            className="px-6 py-2.5 text-[11px] tracking-widest rounded transition-colors"
            style={{
              fontFamily: "Oswald, sans-serif",
              textTransform: "uppercase",
              background: team === t ? data[t].color : "transparent",
              color: team === t ? "#fff" : "#9e9e9e",
              border: `1px solid ${team === t ? data[t].color : "#2a2a2a"}`,
            }}
          >
            {t === "portugal" ? "PORTUGAL" : "ARGENTINA"}
          </button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "CAPS", value: d.caps },
          { label: "GOALS", value: d.goals },
          { label: "GOALS/CAP", value: d.goalsPerCap },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-card text-center"
          >
            <div className="text-[10px] tracking-[0.2em] text-[#9e9e9e] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>
              {stat.label}
            </div>
            <div className="display-title text-[40px]" style={{ color: d.color }}>
              {stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Major Trophies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="stat-card mb-8"
      >
        <h3 className="text-[14px] font-bold tracking-wide mb-4" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          MAJOR TROPHIES
        </h3>
        <div className="flex flex-wrap gap-3">
          {d.majorTrophies.map((trophy) => (
            <span
              key={trophy}
              className="px-4 py-2 rounded text-[12px] font-semibold tracking-wider"
              style={{
                fontFamily: "Oswald, sans-serif",
                textTransform: "uppercase",
                background: `${d.color}20`,
                color: d.color,
                border: `1px solid ${d.color}40`,
              }}
            >
              {trophy}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Goals by Tournament */}
      <div className="stat-card">
        <h3 className="text-[14px] font-bold tracking-wide mb-6" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          GOALS BY TOURNAMENT
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={d.byTournament} layout="vertical" barSize={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" horizontal={false} />
            <XAxis type="number" tick={{ fill: "#9e9e9e", fontSize: 10 }} />
            <YAxis
              type="category"
              dataKey="tournament"
              tick={{ fill: "#9e9e9e", fontSize: 11, fontFamily: "Oswald, sans-serif" }}
              width={120}
            />
            <Tooltip
              contentStyle={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: 4, color: "#fff", fontSize: 12 }}
            />
            <Bar dataKey="goals" radius={[0, 4, 4, 0]}>
              {d.byTournament.map((_, i) => (
                <Cell key={i} fill={d.color} fillOpacity={0.8 - i * 0.1} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
