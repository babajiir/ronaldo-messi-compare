"use client"

import { useState, useMemo } from "react"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line,
} from "recharts"
import { motion } from "framer-motion"

const seasons = ["02/03","03/04","04/05","05/06","06/07","07/08","08/09","09/10","10/11","11/12","12/13","13/14","14/15","15/16","16/17","17/18","18/19","19/20","20/21","21/22","22/23","23/24","24/25"]

const cr7Career = [3,6,9,12,23,42,35,33,60,69,66,51,61,51,44,44,28,37,36,24,18,50,35]
const messiCareer = [1,8,16,14,17,16,38,47,59,73,60,41,58,41,37,45,51,25,30,38,21,32,38]

const cr7Top5 = [2,5,7,9,17,31,26,26,46,53,51,40,48,40,35,35,22,29,28,19,14,40,28]
const messiTop5 = [0,6,12,11,13,12,29,36,45,56,46,31,44,32,29,35,39,19,23,29,16,24,29]

const cr7Other = cr7Career.map((v, i) => v - cr7Top5[i])
const messiOther = messiCareer.map((v, i) => v - messiTop5[i])

const cr7Cumulative = cr7Career.reduce<number[]>((acc, v) => { acc.push((acc.length ? acc[acc.length-1] : 0) + v); return acc }, [])
const messiCumulative = messiCareer.reduce<number[]>((acc, v) => { acc.push((acc.length ? acc[acc.length-1] : 0) + v); return acc }, [])

const cr7Top5Cum = cr7Top5.reduce<number[]>((acc, v) => { acc.push((acc.length ? acc[acc.length-1] : 0) + v); return acc }, [])
const messiTop5Cum = messiTop5.reduce<number[]>((acc, v) => { acc.push((acc.length ? acc[acc.length-1] : 0) + v); return acc }, [])

const cr7OtherCum = cr7Other.reduce<number[]>((acc, v) => { acc.push((acc.length ? acc[acc.length-1] : 0) + v); return acc }, [])
const messiOtherCum = messiOther.reduce<number[]>((acc, v) => { acc.push((acc.length ? acc[acc.length-1] : 0) + v); return acc }, [])

const cr7Comp = [
  { name: "League", career: 540, top5: 540, other: 0 },
  { name: "Champions League", career: 140, top5: 0, other: 140 },
  { name: "Domestic Cup", career: 52, top5: 0, other: 52 },
  { name: "International", career: 143, top5: 0, other: 143 },
  { name: "Other", career: 100, top5: 0, other: 100 },
]

const messiComp = [
  { name: "League", career: 560, top5: 560, other: 0 },
  { name: "Champions League", career: 129, top5: 0, other: 129 },
  { name: "Domestic Cup", career: 56, top5: 0, other: 56 },
  { name: "International", career: 122, top5: 0, other: 122 },
  { name: "Other", career: 49, top5: 0, other: 49 },
]

type Filter = "career" | "top5" | "other"
type PlayerFilter = "both" | "messi" | "ronaldo"

export default function GoalsClient() {
  const [filter, setFilter] = useState<Filter>("career")
  const [player, setPlayer] = useState<PlayerFilter>("both")

  const chartData = useMemo(() => {
    return seasons.map((s, i) => {
      const cr7Goals = filter === "career" ? cr7Career[i] : filter === "top5" ? cr7Top5[i] : cr7Other[i]
      const messiGoals = filter === "career" ? messiCareer[i] : filter === "top5" ? messiTop5[i] : messiOther[i]
      return {
        season: s,
        CR7: cr7Goals,
        MESSI: messiGoals,
      }
    })
  }, [filter])

  const cumData = useMemo(() => {
    let cr7Running = 0
    let messiRunning = 0
    return seasons.map((s, i) => {
      const cr7Goals = filter === "career" ? cr7Career[i] : filter === "top5" ? cr7Top5[i] : cr7Other[i]
      const messiGoals = filter === "career" ? messiCareer[i] : filter === "top5" ? messiTop5[i] : messiOther[i]
      cr7Running += cr7Goals
      messiRunning += messiGoals
      return {
        season: s,
        cumCR7: cr7Running,
        cumMESSI: messiRunning,
      }
    })
  }, [filter])

  const cr7Total = filter === "career" ? 975 : filter === "top5" ? 540 : 435
  const messiTotal = filter === "career" ? 916 : filter === "top5" ? 560 : 356

  const filterLabel = filter === "career" ? "ALL COMPETITIONS" : filter === "top5" ? "TOP 5 LEAGUES" : "OTHER COMPETITIONS"
  const filterSub = filter === "career" ? "Club + Country total" : filter === "top5" ? "Premier League, La Liga, Serie A, Bundesliga, Ligue 1" : "CL, Cups, International, Other"

  const maxCompVal = 560

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <h2 className="section-title text-center mb-6">GOALS ANALYSIS</h2>

      <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
        <div className="flex gap-1 p-1 rounded" style={{ background: "#1a1a1a" }}>
          {(["career", "top5", "other"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-4 py-2 text-[11px] tracking-widest rounded transition-colors"
              style={{
                fontFamily: "Oswald, sans-serif",
                textTransform: "uppercase",
                background: filter === f ? "#ffd600" : "transparent",
                color: filter === f ? "#121212" : "#9e9e9e",
              }}
            >
              {f === "career" ? "CAREER" : f === "top5" ? "TOP 5 LEAGUES" : "OTHER LEAGUES"}
            </button>
          ))}
        </div>
        <div className="flex gap-1 p-1 rounded" style={{ background: "#1a1a1a" }}>
          {(["both", "messi", "ronaldo"] as PlayerFilter[]).map((p) => (
            <button
              key={p}
              onClick={() => setPlayer(p)}
              className="px-4 py-2 text-[11px] tracking-widest rounded transition-colors"
              style={{
                fontFamily: "Oswald, sans-serif",
                textTransform: "uppercase",
                background: player === p ? "#ffd600" : "transparent",
                color: player === p ? "#121212" : "#9e9e9e",
              }}
            >
              {p === "both" ? "CR7 & MESSI" : p === "messi" ? "MESSI" : "CR7"}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Info */}
      <div className="text-center mb-6">
        <div className="text-[10px] tracking-[0.2em] text-[#757575]" style={{ fontFamily: "Oswald, sans-serif" }}>
          VIEWING: {filterLabel}
        </div>
        <div className="text-[11px] text-[#555] mt-1">{filterSub}</div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <motion.div
          key={`cr7-${filter}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#9e9e9e] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>CRISTIANO RONALDO</div>
          <div className="display-title text-[56px]" style={{ color: "#e53935" }}>{cr7Total}</div>
          <div className="text-[11px] text-[#555] mt-1">{filterLabel} GOALS</div>
        </motion.div>
        <motion.div
          key={`messi-${filter}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#9e9e9e] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>LIONEL MESSI</div>
          <div className="display-title text-[56px]" style={{ color: "#42a5f5" }}>{messiTotal}</div>
          <div className="text-[11px] text-[#555] mt-1">{filterLabel} GOALS</div>
        </motion.div>
      </div>

      {/* Bar Chart */}
      <div className="stat-card mb-10">
        <h3 className="text-[16px] font-bold tracking-wide mb-6" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          GOALS PER SEASON — {filterLabel}
        </h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="season" tick={{ fill: "#9e9e9e", fontSize: 10 }} />
            <YAxis tick={{ fill: "#9e9e9e", fontSize: 10 }} />
            <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: 4, color: "#fff", fontSize: 12 }} />
            {(player === "both" || player === "ronaldo") && <Bar dataKey="CR7" fill="#e53935" radius={[2, 2, 0, 0]} />}
            {(player === "both" || player === "messi") && <Bar dataKey="MESSI" fill="#42a5f5" radius={[2, 2, 0, 0]} />}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Cumulative Line Chart */}
      <div className="stat-card mb-10">
        <h3 className="text-[16px] font-bold tracking-wide mb-6" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          CUMULATIVE GOALS — {filterLabel}
        </h3>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={cumData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="season" tick={{ fill: "#9e9e9e", fontSize: 10 }} />
            <YAxis tick={{ fill: "#9e9e9e", fontSize: 10 }} />
            <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: 4, color: "#fff", fontSize: 12 }} />
            {(player === "both" || player === "ronaldo") && <Line type="monotone" dataKey="cumCR7" stroke="#e53935" strokeWidth={2} dot={false} name="CR7" />}
            {(player === "both" || player === "messi") && <Line type="monotone" dataKey="cumMESSI" stroke="#42a5f5" strokeWidth={2} dot={false} name="MESSI" />}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Goals by Competition - Horizontal Bars */}
      <div className="stat-card">
        <h3 className="text-[16px] font-bold tracking-wide mb-6" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          GOALS BY COMPETITION
        </h3>
        <div className="space-y-5">
          {cr7Comp.map((item, i) => {
            const messiItem = messiComp[i]
            const cr7Val = filter === "career" ? item.career : filter === "top5" ? item.top5 : item.other
            const messiVal = filter === "career" ? messiItem.career : filter === "top5" ? messiItem.top5 : messiItem.other
            const cr7Pct = (cr7Val / maxCompVal) * 100
            const messiPct = (messiVal / maxCompVal) * 100

            return (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] text-[#ccc]" style={{ fontFamily: "Oswald, sans-serif" }}>{item.name}</span>
                  <div className="flex gap-4">
                    {(player === "both" || player === "ronaldo") && (
                      <span className="text-[11px] display-title" style={{ color: "#e53935" }}>{cr7Val}</span>
                    )}
                    {(player === "both" || player === "messi") && (
                      <span className="text-[11px] display-title" style={{ color: "#42a5f5" }}>{messiVal}</span>
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  {(player === "both" || player === "ronaldo") && (
                    <div className="relative h-3 rounded overflow-hidden" style={{ background: "#1a1a1a" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${cr7Pct}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                        className="absolute inset-y-0 left-0 rounded"
                        style={{ background: "linear-gradient(90deg, #e53935, #ff8a80)" }}
                      />
                    </div>
                  )}
                  {(player === "both" || player === "messi") && (
                    <div className="relative h-3 rounded overflow-hidden" style={{ background: "#1a1a1a" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${messiPct}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 + 0.05 }}
                        className="absolute inset-y-0 left-0 rounded"
                        style={{ background: "linear-gradient(90deg, #42a5f5, #90caf9)" }}
                      />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <div className="flex items-center justify-center gap-6 mt-6 pt-4" style={{ borderTop: "1px solid #2a2a2a" }}>
          {(player === "both" || player === "ronaldo") && (
            <div className="flex items-center gap-2 text-[10px]" style={{ fontFamily: "Oswald, sans-serif" }}>
              <div className="w-3 h-3 rounded" style={{ background: "#e53935" }} />
              <span style={{ color: "#e53935" }}>RONALDO</span>
            </div>
          )}
          {(player === "both" || player === "messi") && (
            <div className="flex items-center gap-2 text-[10px]" style={{ fontFamily: "Oswald, sans-serif" }}>
              <div className="w-3 h-3 rounded" style={{ background: "#42a5f5" }} />
              <span style={{ color: "#42a5f5" }}>MESSI</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
