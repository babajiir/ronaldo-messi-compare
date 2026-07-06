"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from "recharts"

type Player = "cr7" | "messi"
type Season = "all" | "2024/25" | "2023/24" | "2022/23" | "2021/22" | "europe"

interface ClubEntry {
  club: string
  years: string
  goals: number
  assists: number
  appearances: number
  trophies: number
  color: string
}

const cr7Clubs: ClubEntry[] = [
  { club: "Sporting CP", years: "2002–2003", goals: 5, assists: 5, appearances: 31, trophies: 0, color: "#4caf50" },
  { club: "Manchester United", years: "2003–2009", goals: 118, assists: 69, appearances: 292, trophies: 9, color: "#e53935" },
  { club: "Real Madrid", years: "2009–2018", goals: 450, assists: 131, appearances: 438, trophies: 16, color: "#ffd600" },
  { club: "Juventus", years: "2018–2021", goals: 101, assists: 22, appearances: 134, trophies: 5, color: "#9e9e9e" },
  { club: "Manchester United", years: "2021–2023", goals: 27, assists: 5, appearances: 54, trophies: 0, color: "#e53935" },
  { club: "Al Nassr", years: "2023–present", goals: 131, assists: 23, appearances: 146, trophies: 2, color: "#ffd600" },
]

const messiClubs: ClubEntry[] = [
  { club: "Barcelona", years: "2004–2021", goals: 672, assists: 303, appearances: 778, trophies: 35, color: "#e53935" },
  { club: "Paris Saint-Germain", years: "2021–2023", goals: 32, assists: 35, appearances: 75, trophies: 2, color: "#1e88e5" },
  { club: "Inter Miami", years: "2023–present", goals: 90, assists: 56, appearances: 104, trophies: 3, color: "#e91e8a" },
]

const seasonData: Record<Season, { cr7: { goals: number; assists: number; apps: number }; messi: { goals: number; assists: number; apps: number } }> = {
  all: { cr7: { goals: 832, assists: 265, apps: 1095 }, messi: { goals: 794, assists: 394, apps: 957 } },
  "2024/25": { cr7: { goals: 43, assists: 9, apps: 47 }, messi: { goals: 25, assists: 10, apps: 38 } },
  "2023/24": { cr7: { goals: 50, assists: 6, apps: 51 }, messi: { goals: 26, assists: 13, apps: 41 } },
  "2022/23": { cr7: { goals: 54, assists: 6, apps: 53 }, messi: { goals: 21, assists: 20, apps: 43 } },
  "2021/22": { cr7: { goals: 24, assists: 3, apps: 38 }, messi: { goals: 11, assists: 15, apps: 34 } },
  europe: { cr7: { goals: 701, assists: 242, apps: 949 }, messi: { goals: 704, assists: 338, apps: 853 } },
}

const clubWorldCup = {
  cr7: { goals: 7, assists: 3, apps: 8 },
  messi: { goals: 6, assists: 1, apps: 9 },
}

const uclStats = {
  cr7: { goals: 140, assists: 42, apps: 183, hatTricks: 8 },
  messi: { goals: 129, assists: 40, apps: 163, hatTricks: 8 },
}

export default function ClubCareerClient() {
  const [player, setPlayer] = useState<Player>("cr7")
  const [season, setSeason] = useState<Season>("all")
  const [showDetail, setShowDetail] = useState(false)

  const clubs = player === "cr7" ? cr7Clubs : messiClubs
  const data = seasonData[season]
  const totalGoals = data[player].goals
  const totalAssists = data[player].assists
  const totalApps = data[player].apps

  const europeanOnly = season === "europe"

  const clubPieData = clubs.map((c) => ({ name: c.club, value: c.goals }))
  const clubPieColors = clubs.map((c) => c.color)

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <h2 className="section-title text-center mb-4">CLUB STATS</h2>
      <p className="text-center text-[12px] text-[#757575] mb-8" style={{ fontFamily: "Oswald, sans-serif" }}>
        {europeanOnly ? "All club stats for European clubs (excluding friendlies)" : "Excluding friendlies"}
      </p>

      {/* Season Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-1 mb-8 p-1 rounded-lg" style={{ background: "#1a1a1a" }}>
        {([
          { key: "all" as Season, label: "ALL TIME" },
          { key: "2024/25" as Season, label: "2024/25" },
          { key: "2023/24" as Season, label: "2023/24" },
          { key: "2022/23" as Season, label: "2022/23" },
          { key: "2021/22" as Season, label: "2021/22" },
          { key: "europe" as Season, label: "EXC USA/SAUDI" },
        ]).map((s) => (
          <button
            key={s.key}
            onClick={() => setSeason(s.key)}
            className="px-3 py-1.5 text-[10px] tracking-widest rounded transition-colors"
            style={{
              fontFamily: "Oswald, sans-serif",
              textTransform: "uppercase",
              background: season === s.key ? "#ffd600" : "transparent",
              color: season === s.key ? "#121212" : "#9e9e9e",
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Player Toggle */}
      <div className="flex items-center justify-center gap-2 mb-10">
        <button
          onClick={() => setPlayer("cr7")}
          className="px-6 py-2.5 text-[11px] tracking-widest rounded transition-colors"
          style={{
            fontFamily: "Oswald, sans-serif",
            textTransform: "uppercase",
            background: player === "cr7" ? "#e53935" : "transparent",
            color: player === "cr7" ? "#fff" : "#9e9e9e",
            border: `1px solid ${player === "cr7" ? "#e53935" : "#2a2a2a"}`,
          }}
        >
          CRISTIANO RONALDO
        </button>
        <button
          onClick={() => setPlayer("messi")}
          className="px-6 py-2.5 text-[11px] tracking-widest rounded transition-colors"
          style={{
            fontFamily: "Oswald, sans-serif",
            textTransform: "uppercase",
            background: player === "messi" ? "#42a5f5" : "transparent",
            color: player === "messi" ? "#fff" : "#9e9e9e",
            border: `1px solid ${player === "messi" ? "#42a5f5" : "#2a2a2a"}`,
          }}
        >
          LIONEL MESSI
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
        {[
          { label: "GOALS", value: totalGoals.toLocaleString(), leader: totalGoals > seasonData[season][player === "cr7" ? "messi" : "cr7"].goals },
          { label: "ASSISTS", value: totalAssists.toLocaleString(), leader: totalAssists > seasonData[season][player === "cr7" ? "messi" : "cr7"].assists },
          { label: "APPEARANCES", value: totalApps.toLocaleString(), leader: totalApps > seasonData[season][player === "cr7" ? "messi" : "cr7"].apps },
          { label: "MIN / GOAL", value: totalGoals > 0 ? Math.round((totalApps * 90) / totalGoals).toString() : "-", leader: true },
          { label: "MIN / GOAL CONTRIBUTION", value: (totalGoals + totalAssists) > 0 ? Math.round((totalApps * 90) / (totalGoals + totalAssists)).toString() : "-", leader: true },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="stat-card text-center"
          >
            <div className="text-[9px] tracking-[0.15em] text-[#757575] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>
              {card.label}
            </div>
            <div className="display-title text-[28px]" style={{ color: player === "cr7" ? "#e53935" : "#42a5f5" }}>
              {card.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats Row */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#e53935] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>CRISTIANO RONALDO</div>
          <div className="display-title text-[56px]" style={{ color: "#e53935" }}>{seasonData[season].cr7.goals}</div>
          <div className="text-[10px] text-[#555] mb-3">GOALS · {seasonData[season].cr7.assists} ASSISTS · {seasonData[season].cr7.apps} APPS</div>
          <div className="flex justify-center gap-4 text-[10px] text-[#757575]" style={{ fontFamily: "Oswald, sans-serif" }}>
            <span>{Math.round((seasonData[season].cr7.apps * 90) / Math.max(seasonData[season].cr7.goals, 1))} min/goal</span>
            <span>{Math.round((seasonData[season].cr7.apps * 90) / Math.max(seasonData[season].cr7.goals + seasonData[season].cr7.assists, 1))} min/contribution</span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#42a5f5] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>LIONEL MESSI</div>
          <div className="display-title text-[56px]" style={{ color: "#42a5f5" }}>{seasonData[season].messi.goals}</div>
          <div className="text-[10px] text-[#555] mb-3">GOALS · {seasonData[season].messi.assists} ASSISTS · {seasonData[season].messi.apps} APPS</div>
          <div className="flex justify-center gap-4 text-[10px] text-[#757575]" style={{ fontFamily: "Oswald, sans-serif" }}>
            <span>{Math.round((seasonData[season].messi.apps * 90) / Math.max(seasonData[season].messi.goals, 1))} min/goal</span>
            <span>{Math.round((seasonData[season].messi.apps * 90) / Math.max(seasonData[season].messi.goals + seasonData[season].messi.assists, 1))} min/contribution</span>
          </div>
        </motion.div>
      </div>

      {/* Detailed Stats Button */}
      <div className="flex justify-center mb-10">
        <button
          onClick={() => setShowDetail(true)}
          className="flex items-center gap-2 px-8 py-3 rounded-full display-title text-[13px] tracking-widest transition-all hover:scale-105"
          style={{ background: "#ffd600", color: "#121212", fontFamily: "Oswald, sans-serif" }}
        >
          DETAILED STATS
          <span className="text-[18px] leading-none">⊕</span>
        </button>
      </div>

      {/* Club Timeline */}
      {!europeanOnly && (
        <div className="mb-12">
          <h3 className="text-[14px] font-bold tracking-wide mb-6 text-center" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
            CLUB BY CLUB
          </h3>
          <div className="relative max-w-[800px] mx-auto">
            <div className="absolute left-[14px] top-0 bottom-0 w-[2px]" style={{ background: "#2a2a2a" }} />
            <div className="space-y-6">
              {clubs.map((club, i) => (
                <motion.div
                  key={`${club.club}-${i}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-[6px] top-3 w-[18px] h-[18px] rounded-full border-[3px]" style={{ borderColor: club.color, background: "#121212" }} />
                  <div className="stat-card">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="display-title text-[20px] mb-1" style={{ color: club.color }}>{club.club}</h3>
                        <div className="text-[11px] text-[#9e9e9e]" style={{ fontFamily: "Oswald, sans-serif" }}>{club.years}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-[#555] mb-1" style={{ fontFamily: "Oswald, sans-serif" }}>TROPHIES</div>
                        <div className="display-title text-[24px] text-white">{club.trophies}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      <div>
                        <div className="text-[10px] text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>GOALS</div>
                        <div className="display-title text-[20px] text-white">{club.goals}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>ASSISTS</div>
                        <div className="display-title text-[20px] text-white">{club.assists}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>APPS</div>
                        <div className="display-title text-[20px] text-white">{club.appearances}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Club Goals Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        <div className="stat-card text-center">
          <h3 className="text-[14px] font-bold tracking-wide mb-4" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#e53935" }}>
            CR7 GOALS BY CLUB
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={clubPieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={0}>
                {clubPieData.map((_, i) => <Cell key={i} fill={clubPieColors[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: 4, color: "#fff", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {clubs.map((c, i) => (
              <div key={c.club} className="flex items-center gap-1.5 text-[10px] text-[#9e9e9e]">
                <div className="w-2 h-2 rounded-full" style={{ background: clubPieColors[i] }} />
                {c.club} ({c.goals})
              </div>
            ))}
          </div>
        </div>
        <div className="stat-card">
          <h3 className="text-[14px] font-bold tracking-wide mb-4 text-center" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
            UCL STATS
          </h3>
          <div className="space-y-4">
            {[
              { label: "UCL GOALS", cr7: uclStats.cr7.goals, messi: uclStats.messi.goals },
              { label: "UCL ASSISTS", cr7: uclStats.cr7.assists, messi: uclStats.messi.assists },
              { label: "UCL APPEARANCES", cr7: uclStats.cr7.apps, messi: uclStats.messi.apps },
              { label: "UCL HAT-TRICKS", cr7: uclStats.cr7.hatTricks, messi: uclStats.messi.hatTricks },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-[9px] tracking-[0.15em] text-[#757575] mb-1" style={{ fontFamily: "Oswald, sans-serif" }}>{stat.label}</div>
                <div className="flex items-center gap-2">
                  <span className="display-title text-[16px] w-12 text-right" style={{ color: stat.cr7 >= stat.messi ? "#e53935" : "#9e9e9e" }}>{stat.cr7}</span>
                  <div className="flex-1 h-[4px] rounded-full overflow-hidden" style={{ background: "#252525" }}>
                    <div className="h-full rounded-full" style={{ width: `${(stat.cr7 / Math.max(stat.cr7, stat.messi, 1)) * 100}%`, background: "#e53935" }} />
                  </div>
                  <div className="flex-1 h-[4px] rounded-full overflow-hidden" style={{ background: "#252525" }}>
                    <div className="h-full rounded-full" style={{ width: `${(stat.messi / Math.max(stat.cr7, stat.messi, 1)) * 100}%`, background: "#42a5f5" }} />
                  </div>
                  <span className="display-title text-[16px] w-12" style={{ color: stat.messi >= stat.cr7 ? "#42a5f5" : "#9e9e9e" }}>{stat.messi}</span>
                </div>
              </div>
            ))}
            <div className="flex justify-between text-[10px] mt-2" style={{ fontFamily: "Oswald, sans-serif" }}>
              <span style={{ color: "#e53935" }}>CR7</span>
              <span style={{ color: "#42a5f5" }}>MESSI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Club World Cup */}
      <div className="stat-card mb-10">
        <h3 className="text-[14px] font-bold tracking-wide mb-6 text-center" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          CLUB WORLD CUP
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-[11px] tracking-[0.2em] text-[#e53935] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>CR7</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "GOALS", val: clubWorldCup.cr7.goals },
                { label: "ASSISTS", val: clubWorldCup.cr7.assists },
                { label: "APPS", val: clubWorldCup.cr7.apps },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-[9px] text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>{s.label}</div>
                  <div className="display-title text-[24px] text-white">{s.val}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center">
            <div className="text-[11px] tracking-[0.2em] text-[#42a5f5] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>MESSI</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "GOALS", val: clubWorldCup.messi.goals },
                { label: "ASSISTS", val: clubWorldCup.messi.assists },
                { label: "APPS", val: clubWorldCup.messi.apps },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-[9px] text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>{s.label}</div>
                  <div className="display-title text-[24px] text-white">{s.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Stats Modal */}
      <AnimatePresence>
        {showDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto"
            style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
            onClick={() => setShowDetail(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              className="relative w-full max-w-[1000px] my-6 mx-4 rounded-xl overflow-hidden"
              style={{ background: "#1a1a1a" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 px-6 py-5 flex items-center justify-between" style={{ background: "#1a1a1a", borderBottom: "1px solid #2a2a2a" }}>
                <div className="flex-1 text-center">
                  <div className="text-[10px] tracking-[0.3em] text-[#757575] mb-1" style={{ fontFamily: "Oswald, sans-serif" }}>
                    {europeanOnly ? "EUROPEAN CLUBS ONLY" : "ALL CLUB STATS"}
                  </div>
                  <h2 className="display-title text-[20px] text-white">CLUB CAREER</h2>
                </div>
                <button
                  onClick={() => setShowDetail(false)}
                  className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold"
                  style={{ background: "#ffd600", color: "#121212" }}
                >
                  ×
                </button>
              </div>

              <div className="px-6 pb-8 space-y-8">
                {/* Goal Contributions */}
                <div>
                  <div className="text-center mb-4">
                    <span className="inline-block px-4 py-1.5 rounded-full text-[11px] tracking-widest" style={{ fontFamily: "Oswald, sans-serif", background: "#252525", color: "#9e9e9e", border: "1px solid #333" }}>
                      Goal Contributions
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: "GOALS", cr7: data.cr7.goals.toString(), messi: data.messi.goals.toString(), leader: data.cr7.goals > data.messi.goals ? "cr7" : "messi" },
                      { label: "ASSISTS", cr7: data.cr7.assists.toString(), messi: data.messi.assists.toString(), leader: data.cr7.assists > data.messi.assists ? "cr7" : "messi" },
                      { label: "APPEARANCES", cr7: data.cr7.apps.toString(), messi: data.messi.apps.toString(), leader: data.cr7.apps > data.messi.apps ? "cr7" : "messi" },
                      { label: "GOALS PER GAME", cr7: (data.cr7.goals / data.cr7.apps).toFixed(2), messi: (data.messi.goals / data.messi.apps).toFixed(2), leader: (data.cr7.goals / data.cr7.apps) > (data.messi.goals / data.messi.apps) ? "cr7" : "messi" },
                      { label: "MIN PER GOAL", cr7: Math.round((data.cr7.apps * 90) / Math.max(data.cr7.goals, 1)).toString(), messi: Math.round((data.messi.apps * 90) / Math.max(data.messi.goals, 1)).toString(), leader: "messi" },
                      { label: "MIN PER G/A", cr7: Math.round((data.cr7.apps * 90) / Math.max(data.cr7.goals + data.cr7.assists, 1)).toString(), messi: Math.round((data.messi.apps * 90) / Math.max(data.messi.goals + data.messi.assists, 1)).toString(), leader: "messi" },
                      { label: "HAT-TRICKS", cr7: player === "cr7" ? "58" : "48", messi: player === "cr7" ? "48" : "58", leader: "cr7" },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-lg overflow-hidden" style={{ background: "#222", border: "1px solid #2a2a2a" }}>
                        <div className="text-center py-2 px-2 text-[9px] tracking-[0.15em] text-[#757575]" style={{ fontFamily: "Oswald, sans-serif", borderBottom: "1px solid #2a2a2a" }}>
                          {stat.label}
                        </div>
                        <div className="grid grid-cols-2">
                          <div className="text-center py-3 px-2" style={{ background: stat.leader === "messi" ? "rgba(66,165,245,0.15)" : "transparent" }}>
                            <div className="display-title text-[20px]" style={{ color: stat.leader === "messi" ? "#42a5f5" : "#ccc" }}>{stat.messi}</div>
                            <div className="text-[8px] tracking-widest" style={{ fontFamily: "Oswald, sans-serif", color: "#42a5f5" }}>MESSI {stat.leader === "messi" && <span style={{ color: "#ffd600" }}>★</span>}</div>
                          </div>
                          <div className="text-center py-3 px-2" style={{ background: stat.leader === "cr7" ? "rgba(229,57,53,0.15)" : "transparent" }}>
                            <div className="display-title text-[20px]" style={{ color: stat.leader === "cr7" ? "#e53935" : "#ccc" }}>{stat.cr7}</div>
                            <div className="text-[8px] tracking-widest" style={{ fontFamily: "Oswald, sans-serif", color: "#e53935" }}>RONALDO {stat.leader === "cr7" && <span style={{ color: "#ffd600" }}>★</span>}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 text-center text-[10px] text-[#555]" style={{ borderTop: "1px solid #2a2a2a" }}>
                Stats updated June 2026 · Excluding club friendlies
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
