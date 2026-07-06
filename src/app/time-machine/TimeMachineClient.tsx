"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
} from "recharts"

interface SeasonData {
  season: string
  goals: number
  assists: number
  appearances: number
  trophies: number
  fin: number
  dri: number
  sho: number
  pas: number
  def: number
  phy: number
}

const cr7Seasons: SeasonData[] = [
  { season: "02/03", goals: 5, assists: 5, appearances: 31, trophies: 0, fin: 60, dri: 65, sho: 55, pas: 50, def: 25, phy: 45 },
  { season: "03/04", goals: 6, assists: 9, appearances: 40, trophies: 1, fin: 62, dri: 72, sho: 58, pas: 55, def: 28, phy: 48 },
  { season: "04/05", goals: 9, assists: 9, appearances: 50, trophies: 0, fin: 65, dri: 78, sho: 62, pas: 58, def: 30, phy: 50 },
  { season: "05/06", goals: 12, assists: 11, appearances: 53, trophies: 1, fin: 68, dri: 82, sho: 68, pas: 62, def: 32, phy: 52 },
  { season: "06/07", goals: 23, assists: 16, appearances: 53, trophies: 1, fin: 75, dri: 88, sho: 75, pas: 68, def: 34, phy: 58 },
  { season: "07/08", goals: 42, assists: 12, appearances: 49, trophies: 4, fin: 88, dri: 90, sho: 88, pas: 72, def: 36, phy: 65 },
  { season: "08/09", goals: 35, assists: 12, appearances: 53, trophies: 2, fin: 90, dri: 88, sho: 90, pas: 74, def: 35, phy: 66 },
  { season: "09/10", goals: 33, assists: 11, appearances: 44, trophies: 1, fin: 92, dri: 86, sho: 92, pas: 72, def: 32, phy: 68 },
  { season: "10/11", goals: 60, assists: 15, appearances: 54, trophies: 2, fin: 95, dri: 85, sho: 95, pas: 74, def: 30, phy: 72 },
  { season: "11/12", goals: 69, assists: 18, appearances: 58, trophies: 1, fin: 96, dri: 84, sho: 96, pas: 76, def: 30, phy: 74 },
  { season: "12/13", goals: 66, assists: 15, appearances: 56, trophies: 0, fin: 95, dri: 83, sho: 96, pas: 75, def: 28, phy: 74 },
  { season: "13/14", goals: 51, assists: 17, appearances: 47, trophies: 1, fin: 94, dri: 82, sho: 95, pas: 74, def: 28, phy: 73 },
  { season: "14/15", goals: 61, assists: 21, appearances: 54, trophies: 0, fin: 94, dri: 80, sho: 94, pas: 75, def: 27, phy: 74 },
  { season: "15/16", goals: 51, assists: 14, appearances: 46, trophies: 2, fin: 93, dri: 78, sho: 93, pas: 73, def: 26, phy: 74 },
  { season: "16/17", goals: 44, assists: 9, appearances: 44, trophies: 2, fin: 92, dri: 76, sho: 92, pas: 71, def: 25, phy: 75 },
  { season: "17/18", goals: 44, assists: 8, appearances: 44, trophies: 1, fin: 91, dri: 74, sho: 91, pas: 70, def: 24, phy: 74 },
  { season: "18/19", goals: 28, assists: 10, appearances: 43, trophies: 1, fin: 88, dri: 72, sho: 88, pas: 68, def: 23, phy: 73 },
  { season: "19/20", goals: 37, assists: 7, appearances: 46, trophies: 2, fin: 88, dri: 70, sho: 88, pas: 66, def: 22, phy: 74 },
  { season: "20/21", goals: 36, assists: 4, appearances: 44, trophies: 1, fin: 86, dri: 68, sho: 86, pas: 64, def: 22, phy: 74 },
  { season: "21/22", goals: 24, assists: 3, appearances: 38, trophies: 0, fin: 82, dri: 64, sho: 82, pas: 60, def: 21, phy: 72 },
  { season: "22/23", goals: 54, assists: 6, appearances: 53, trophies: 1, fin: 87, dri: 62, sho: 87, pas: 60, def: 20, phy: 74 },
  { season: "23/24", goals: 50, assists: 6, appearances: 51, trophies: 1, fin: 85, dri: 58, sho: 85, pas: 58, def: 18, phy: 73 },
  { season: "24/25", goals: 43, assists: 9, appearances: 47, trophies: 1, fin: 83, dri: 56, sho: 83, pas: 56, def: 17, phy: 72 },
]

const messiSeasons: SeasonData[] = [
  { season: "04/05", goals: 8, assists: 3, appearances: 25, trophies: 2, fin: 72, dri: 85, sho: 65, pas: 70, def: 20, phy: 40 },
  { season: "05/06", goals: 14, assists: 3, appearances: 34, trophies: 2, fin: 78, dri: 88, sho: 70, pas: 72, def: 22, phy: 42 },
  { season: "06/07", goals: 17, assists: 3, appearances: 41, trophies: 0, fin: 82, dri: 92, sho: 75, pas: 76, def: 24, phy: 44 },
  { season: "07/08", goals: 16, assists: 7, appearances: 43, trophies: 0, fin: 85, dri: 95, sho: 78, pas: 80, def: 25, phy: 46 },
  { season: "08/09", goals: 38, assists: 18, appearances: 51, trophies: 6, fin: 92, dri: 97, sho: 88, pas: 88, def: 28, phy: 50 },
  { season: "09/10", goals: 47, assists: 12, appearances: 53, trophies: 1, fin: 95, dri: 97, sho: 92, pas: 90, def: 28, phy: 52 },
  { season: "10/11", goals: 59, assists: 24, appearances: 55, trophies: 4, fin: 98, dri: 98, sho: 95, pas: 95, def: 30, phy: 55 },
  { season: "11/12", goals: 73, assists: 32, appearances: 60, trophies: 2, fin: 99, dri: 98, sho: 98, pas: 96, def: 30, phy: 58 },
  { season: "12/13", goals: 60, assists: 16, appearances: 50, trophies: 0, fin: 97, dri: 97, sho: 96, pas: 94, def: 28, phy: 56 },
  { season: "13/14", goals: 41, assists: 14, appearances: 46, trophies: 0, fin: 95, dri: 96, sho: 94, pas: 93, def: 27, phy: 55 },
  { season: "14/15", goals: 58, assists: 27, appearances: 57, trophies: 5, fin: 97, dri: 97, sho: 96, pas: 96, def: 28, phy: 58 },
  { season: "15/16", goals: 41, assists: 23, appearances: 49, trophies: 2, fin: 96, dri: 96, sho: 95, pas: 95, def: 27, phy: 57 },
  { season: "16/17", goals: 37, assists: 16, appearances: 44, trophies: 1, fin: 95, dri: 95, sho: 94, pas: 94, def: 26, phy: 57 },
  { season: "17/18", goals: 45, assists: 18, appearances: 54, trophies: 2, fin: 95, dri: 94, sho: 94, pas: 94, def: 26, phy: 58 },
  { season: "18/19", goals: 51, assists: 22, appearances: 50, trophies: 1, fin: 95, dri: 93, sho: 93, pas: 95, def: 25, phy: 57 },
  { season: "19/20", goals: 25, assists: 21, appearances: 44, trophies: 1, fin: 93, dri: 92, sho: 90, pas: 94, def: 25, phy: 55 },
  { season: "20/21", goals: 30, assists: 9, appearances: 47, trophies: 2, fin: 92, dri: 90, sho: 88, pas: 92, def: 24, phy: 54 },
  { season: "21/22", goals: 11, assists: 15, appearances: 34, trophies: 0, fin: 88, dri: 88, sho: 84, pas: 90, def: 23, phy: 50 },
  { season: "22/23", goals: 21, assists: 20, appearances: 43, trophies: 2, fin: 90, dri: 88, sho: 86, pas: 92, def: 24, phy: 52 },
  { season: "23/24", goals: 26, assists: 13, appearances: 41, trophies: 2, fin: 88, dri: 86, sho: 84, pas: 90, def: 22, phy: 50 },
  { season: "24/25", goals: 25, assists: 10, appearances: 38, trophies: 2, fin: 87, dri: 85, sho: 83, pas: 89, def: 21, phy: 49 },
]

export default function TimeMachineClient() {
  const [cr7Idx, setCr7Idx] = useState(11) // 11/12
  const [messiIdx, setMessiIdx] = useState(11) // 11/12
  const [eraNorm, setEraNorm] = useState(false)

  const cr7 = cr7Seasons[cr7Idx]
  const messi = messiSeasons[messiIdx]

  const radarData = [
    { attribute: "Finishing", CR7: cr7.fin, MESSI: messi.fin },
    { attribute: "Dribbling", CR7: cr7.dri, MESSI: messi.dri },
    { attribute: "Shooting", CR7: cr7.sho, MESSI: messi.sho },
    { attribute: "Passing", CR7: cr7.pas, MESSI: messi.pas },
    { attribute: "Defending", CR7: cr7.def, MESSI: messi.def },
    { attribute: "Physical", CR7: cr7.phy, MESSI: messi.phy },
  ]

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <h2 className="section-title text-center mb-10">TIME MACHINE ERA SIMULATOR</h2>

      {/* Season Selectors */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="stat-card">
          <h3 className="text-[11px] tracking-[0.2em] text-[#e53935] mb-3" style={{ fontFamily: "Oswald, sans-serif" }}>
            CR7 SEASON
          </h3>
          <select
            value={cr7Idx}
            onChange={(e) => setCr7Idx(Number(e.target.value))}
            className="w-full px-3 py-2 rounded text-[13px] bg-[#252525] text-white border border-[#333] outline-none"
          >
            {cr7Seasons.map((s, i) => (
              <option key={i} value={i}>{s.season} — {s.goals}G, {s.assists}A, {s.appearances} apps</option>
            ))}
          </select>
        </div>
        <div className="stat-card">
          <h3 className="text-[11px] tracking-[0.2em] text-[#42a5f5] mb-3" style={{ fontFamily: "Oswald, sans-serif" }}>
            MESSI SEASON
          </h3>
          <select
            value={messiIdx}
            onChange={(e) => setMessiIdx(Number(e.target.value))}
            className="w-full px-3 py-2 rounded text-[13px] bg-[#252525] text-white border border-[#333] outline-none"
          >
            {messiSeasons.map((s, i) => (
              <option key={i} value={i}>{s.season} — {s.goals}G, {s.assists}A, {s.appearances} apps</option>
            ))}
          </select>
        </div>
      </div>

      {/* Era Normalize Toggle */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <span className="text-[11px] tracking-widest text-[#9e9e9e]" style={{ fontFamily: "Oswald, sans-serif" }}>ERA NORMALIZE</span>
        <button
          onClick={() => setEraNorm(!eraNorm)}
          className="w-10 h-5 rounded-full transition-colors relative"
          style={{ background: eraNorm ? "#ffd600" : "#333" }}
        >
          <div
            className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform"
            style={{ left: eraNorm ? "22px" : "2px" }}
          />
        </button>
      </div>

      {/* Season Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <motion.div
          key={`cr7-${cr7Idx}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#e53935] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>CR7</div>
          <div className="display-title text-[14px] text-[#555] mb-4">{cr7.season} SEASON</div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "GOALS", val: cr7.goals },
              { label: "ASSISTS", val: cr7.assists },
              { label: "APPS", val: cr7.appearances },
              { label: "TROPHIES", val: cr7.trophies },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-[9px] text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>{s.label}</div>
                <div className="display-title text-[22px] text-white">{s.val}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          key={`messi-${messiIdx}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="stat-card text-center"
        >
          <div className="text-[11px] tracking-[0.2em] text-[#42a5f5] mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>MESSI</div>
          <div className="display-title text-[14px] text-[#555] mb-4">{messi.season} SEASON</div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "GOALS", val: messi.goals },
              { label: "ASSISTS", val: messi.assists },
              { label: "APPS", val: messi.appearances },
              { label: "TROPHIES", val: messi.trophies },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-[9px] text-[#555]" style={{ fontFamily: "Oswald, sans-serif" }}>{s.label}</div>
                <div className="display-title text-[22px] text-white">{s.val}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Radar */}
      <div className="stat-card">
        <h3 className="text-[14px] font-bold tracking-wide mb-4" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>
          SEASON COMPARISON RADAR
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#2a2a2a" />
            <PolarAngleAxis dataKey="attribute" tick={{ fill: "#9e9e9e", fontSize: 11, fontFamily: "Oswald, sans-serif" }} />
            <PolarRadiusAxis tick={{ fill: "#555", fontSize: 10 }} domain={[0, 100]} />
            <Radar name="CR7" dataKey="CR7" stroke="#e53935" fill="#e53935" fillOpacity={0.2} strokeWidth={2} />
            <Radar name="MESSI" dataKey="MESSI" stroke="#42a5f5" fill="#42a5f5" fillOpacity={0.2} strokeWidth={2} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
