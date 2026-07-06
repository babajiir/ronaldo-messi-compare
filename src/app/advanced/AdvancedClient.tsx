"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"

type Season = "all" | "2002-2003" | "2003-2004" | "2004-2005" | "2005-2006" | "2006-2007" | "2007-2008" | "2008-2009" | "2009-2010" | "2010-2011" | "2011-2012" | "2012-2013" | "2013-2014" | "2014-2015" | "2015-2016" | "2016-2017" | "2017-2018" | "2018-2019" | "2019-2020" | "2020-2021" | "2021-2022" | "2022-2023" | "2023-2024" | "2024-2025" | "2025-2026"

const seasonLabels: Record<string, string> = {
  all: "Career Totals", "2002-2003": "2002/03", "2003-2004": "2003/04", "2004-2005": "2004/05",
  "2005-2006": "2005/06", "2006-2007": "2006/07", "2007-2008": "2007/08", "2008-2009": "2008/09",
  "2009-2010": "2009/10", "2010-2011": "2010/11", "2011-2012": "2011/12", "2012-2013": "2012/13",
  "2013-2014": "2013/14", "2014-2015": "2014/15", "2015-2016": "2015/16", "2016-2017": "2016/17",
  "2017-2018": "2017/18", "2018-2019": "2018/19", "2019-2020": "2019/20", "2020-2021": "2020/21",
  "2021-2022": "2021/22", "2022-2023": "2022/23", "2023-2024": "2023/24", "2024-2025": "2024/25",
  "2025-2026": "2025/26",
}

const seasonFilters: [Season, string][] = [
  ["all", "CAREER"], ["2002-2003", "02/03"], ["2003-2004", "03/04"], ["2004-2005", "04/05"],
  ["2005-2006", "05/06"], ["2006-2007", "06/07"], ["2007-2008", "07/08"], ["2008-2009", "08/09"],
  ["2009-2010", "09/10"], ["2010-2011", "10/11"], ["2011-2012", "11/12"], ["2012-2013", "12/13"],
  ["2013-2014", "13/14"], ["2014-2015", "14/15"], ["2015-2016", "15/16"], ["2016-2017", "16/17"],
  ["2017-2018", "17/18"], ["2018-2019", "18/19"], ["2019-2020", "19/20"], ["2020-2021", "20/21"],
  ["2021-2022", "21/22"], ["2022-2023", "22/23"], ["2023-2024", "23/24"], ["2024-2025", "24/25"],
  ["2025-2026", "25/26"],
]

// Per-season All Competitions data from messivsronaldo.app
const cr7SeasonData: Record<string, { g: number; a: number; apps: number; mins: number }> = {
  all:           { g: 975, a: 261, apps: 1327, mins: 90229 },
  "2002-2003":   { g: 5,   a: 4,   apps: 31,   mins: 1392 },
  "2003-2004":   { g: 6,   a: 6,   apps: 40,   mins: 2356 },
  "2004-2005":   { g: 9,   a: 8,   apps: 50,   mins: 3719 },
  "2005-2006":   { g: 12,  a: 8,   apps: 47,   mins: 3413 },
  "2006-2007":   { g: 23,  a: 14,  apps: 53,   mins: 4398 },
  "2007-2008":   { g: 42,  a: 7,   apps: 49,   mins: 4155 },
  "2008-2009":   { g: 26,  a: 9,   apps: 53,   mins: 4322 },
  "2009-2010":   { g: 33,  a: 8,   apps: 35,   mins: 2921 },
  "2010-2011":   { g: 53,  a: 16,  apps: 54,   mins: 4607 },
  "2011-2012":   { g: 60,  a: 15,  apps: 55,   mins: 4902 },
  "2012-2013":   { g: 55,  a: 12,  apps: 55,   mins: 4634 },
  "2013-2014":   { g: 51,  a: 14,  apps: 47,   mins: 4030 },
  "2014-2015":   { g: 61,  a: 21,  apps: 54,   mins: 4641 },
  "2015-2016":   { g: 51,  a: 15,  apps: 48,   mins: 4293 },
  "2016-2017":   { g: 42,  a: 11,  apps: 46,   mins: 4126 },
  "2017-2018":   { g: 44,  a: 8,   apps: 44,   mins: 3670 },
  "2018-2019":   { g: 28,  a: 10,  apps: 43,   mins: 3646 },
  "2019-2020":   { g: 37,  a: 5,   apps: 46,   mins: 4080 },
  "2020-2021":   { g: 36,  a: 5,   apps: 44,   mins: 3751 },
  "2021-2022":   { g: 24,  a: 3,   apps: 39,   mins: 3222 },
  "2022-2023":   { g: 17,  a: 4,   apps: 35,   mins: 2752 },
  "2023-2024":   { g: 50,  a: 13,  apps: 51,   mins: 4477 },
  "2024-2025":   { g: 35,  a: 4,   apps: 41,   mins: 3563 },
  "2025-2026":   { g: 30,  a: 4,   apps: 37,   mins: 3159 },
}

const messiSeasonData: Record<string, { g: number; a: number; apps: number; mins: number }> = {
  all:           { g: 916, a: 414, apps: 1158, mins: 78653 },
  "2002-2003":   { g: 0,   a: 0,   apps: 0,    mins: 0 },
  "2003-2004":   { g: 0,   a: 0,   apps: 0,    mins: 0 },
  "2004-2005":   { g: 1,   a: 0,   apps: 9,    mins: 234 },
  "2005-2006":   { g: 8,   a: 3,   apps: 25,   mins: 1419 },
  "2006-2007":   { g: 17,  a: 3,   apps: 36,   mins: 2765 },
  "2007-2008":   { g: 16,  a: 13,  apps: 40,   mins: 2959 },
  "2008-2009":   { g: 38,  a: 17,  apps: 51,   mins: 3901 },
  "2009-2010":   { g: 47,  a: 11,  apps: 53,   mins: 4406 },
  "2010-2011":   { g: 53,  a: 23,  apps: 55,   mins: 4574 },
  "2011-2012":   { g: 73,  a: 30,  apps: 60,   mins: 5221 },
  "2012-2013":   { g: 60,  a: 15,  apps: 50,   mins: 4067 },
  "2013-2014":   { g: 41,  a: 14,  apps: 46,   mins: 3743 },
  "2014-2015":   { g: 58,  a: 27,  apps: 57,   mins: 5061 },
  "2015-2016":   { g: 41,  a: 23,  apps: 49,   mins: 4229 },
  "2016-2017":   { g: 54,  a: 16,  apps: 52,   mins: 4452 },
  "2017-2018":   { g: 45,  a: 18,  apps: 54,   mins: 4471 },
  "2018-2019":   { g: 51,  a: 19,  apps: 50,   mins: 4024 },
  "2019-2020":   { g: 31,  a: 25,  apps: 44,   mins: 3812 },
  "2020-2021":   { g: 38,  a: 12,  apps: 47,   mins: 4192 },
  "2021-2022":   { g: 11,  a: 14,  apps: 34,   mins: 2871 },
  "2022-2023":   { g: 21,  a: 20,  apps: 41,   mins: 3630 },
  "2023-2024":   { g: 25,  a: 16,  apps: 29,   mins: 2321 },
  "2024-2025":   { g: 33,  a: 9,   apps: 39,   mins: 3202 },
  "2025-2026":   { g: 32,  a: 25,  apps: 36,   mins: 3099 },
}

interface StatRow { label: string; cr7: string; messi: string; cr7Sub?: string; messiSub?: string; leader?: "cr7" | "messi" | "tie" }

const SectionHeader = ({ num, title, sub }: { num: number; title: string; sub: string }) => (
  <div className="mb-4">
    <div className="flex items-center gap-2">
      <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "#ffd600", color: "#121212", fontFamily: "Oswald, sans-serif", fontWeight: 700 }}>{num}</span>
      <h3 className="text-[14px] font-bold tracking-wide" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", color: "#ffd600" }}>{title}</h3>
    </div>
    <div className="text-[10px] text-[#555] mt-1 ml-7">{sub}</div>
  </div>
)

const StatTable = ({ rows }: { rows: StatRow[] }) => (
  <div>
    <div className="grid grid-cols-[1fr_120px_120px] text-[10px] tracking-widest py-2 px-3" style={{ fontFamily: "Oswald, sans-serif", color: "#757575", borderBottom: "1px solid #2a2a2a" }}>
      <div>METRIC</div>
      <div className="text-center" style={{ color: "#e53935" }}>CR7</div>
      <div className="text-center" style={{ color: "#42a5f5" }}>MESSI</div>
    </div>
    {rows.map((row, i) => (
      <div
        key={row.label}
        className="grid grid-cols-[1fr_120px_120px] text-[12px] py-2 px-3 items-center group hover:bg-[#1e1e1e] transition-colors"
        style={{ borderBottom: "1px solid #252525", background: i % 2 === 0 ? "#1a1a1a" : "transparent" }}
      >
        <div className="text-[#ccc] text-[11px]">{row.label}</div>
        <div className="text-center">
          <span className="display-title text-[14px]" style={{ color: row.leader === "cr7" ? "#e53935" : "#9e9e9e" }}>{row.cr7}</span>
          {row.cr7Sub && <div className="text-[8px] text-[#555]">{row.cr7Sub}</div>}
        </div>
        <div className="text-center">
          <span className="display-title text-[14px]" style={{ color: row.leader === "messi" ? "#42a5f5" : "#9e9e9e" }}>{row.messi}</span>
          {row.messiSub && <div className="text-[8px] text-[#555]">{row.messiSub}</div>}
        </div>
      </div>
    ))}
  </div>
)

const FilterBtn = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className="px-3 py-1.5 text-[10px] tracking-widest rounded transition-all duration-150"
    style={{
      fontFamily: "Oswald, sans-serif",
      textTransform: "uppercase",
      background: active ? "#ffd600" : "transparent",
      color: active ? "#121212" : "#9e9e9e",
      border: `1px solid ${active ? "#ffd600" : "#2a2a2a"}`,
      fontWeight: active ? 700 : 400,
    }}
  >
    {label}
  </button>
)

export default function AdvancedClient() {
  const [season, setSeason] = useState<Season>("all")

  const rows = useMemo(() => {
    const cr7 = cr7SeasonData[season] ?? cr7SeasonData.all!
    const messi = messiSeasonData[season] ?? messiSeasonData.all!

    const cr7Contrib = cr7.g + cr7.a
    const messiContrib = messi.g + messi.a

    const cr7MinG = cr7.g > 0 ? Math.round(cr7.mins / cr7.g) : 0
    const messiMinG = messi.g > 0 ? Math.round(messi.mins / messi.g) : 0
    const cr7MinC = cr7Contrib > 0 ? Math.round(cr7.mins / cr7Contrib) : 0
    const messiMinC = messiContrib > 0 ? Math.round(messi.mins / messiContrib) : 0

    const cr7GPG = cr7.apps > 0 ? (cr7.g / cr7.apps).toFixed(2) : "0.00"
    const messiGPG = messi.apps > 0 ? (messi.g / messi.apps).toFixed(2) : "0.00"
    const cr7APG = cr7.apps > 0 ? (cr7.a / cr7.apps).toFixed(2) : "0.00"
    const messiAPG = messi.apps > 0 ? (messi.a / messi.apps).toFixed(2) : "0.00"
    const cr7GAPG = cr7.apps > 0 ? (cr7Contrib / cr7.apps).toFixed(2) : "0.00"
    const messiGAPG = messi.apps > 0 ? (messiContrib / messi.apps).toFixed(2) : "0.00"

    const gpgLeader: "cr7" | "messi" = parseFloat(cr7GPG) > parseFloat(messiGPG) ? "cr7" : "messi"
    const apgLeader: "cr7" | "messi" = parseFloat(cr7APG) > parseFloat(messiAPG) ? "cr7" : "messi"
    const gapgLeader: "cr7" | "messi" = parseFloat(cr7GAPG) > parseFloat(messiGAPG) ? "cr7" : "messi"

    return {
      section1: [
        { label: "GOAL CONTRIBUTIONS (G+A)", cr7: cr7Contrib > 0 ? cr7Contrib.toLocaleString() : "0", messi: messiContrib > 0 ? messiContrib.toLocaleString() : "0", leader: messiContrib > cr7Contrib ? "messi" as const : (cr7Contrib > messiContrib ? "cr7" as const : "tie" as const) },
        { label: "MINUTES PER GOAL/ASSIST", cr7: cr7MinC > 0 ? `${cr7MinC} min` : "—", messi: messiMinC > 0 ? `${messiMinC} min` : "—", leader: (messiMinC > 0 && messiMinC < cr7MinC) ? "messi" as const : (cr7MinC > 0 && cr7MinC < messiMinC ? "cr7" as const : "tie" as const) },
        { label: "GOALS", cr7: cr7.g.toLocaleString(), messi: messi.g.toLocaleString(), leader: messi.g > cr7.g ? "messi" as const : (cr7.g > messi.g ? "cr7" as const : "tie" as const) },
        { label: "ASSISTS", cr7: cr7.a.toLocaleString(), messi: messi.a.toLocaleString(), leader: messi.a > cr7.a ? "messi" as const : (cr7.a > messi.a ? "cr7" as const : "tie" as const) },
        { label: "APPEARANCES", cr7: cr7.apps.toLocaleString(), messi: messi.apps.toLocaleString(), leader: cr7.apps > messi.apps ? "cr7" as const : (messi.apps > cr7.apps ? "messi" as const : "tie" as const) },
        { label: "MINUTES PLAYED", cr7: cr7.mins > 0 ? cr7.mins.toLocaleString() : "0", messi: messi.mins > 0 ? messi.mins.toLocaleString() : "0", leader: cr7.mins > messi.mins ? "cr7" as const : (messi.mins > cr7.mins ? "messi" as const : "tie" as const) },
        { label: "GOALS PER GAME", cr7: cr7GPG, messi: messiGPG, leader: gpgLeader },
        { label: "ASSISTS PER GAME", cr7: cr7APG, messi: messiAPG, leader: apgLeader },
        { label: "G+A PER GAME", cr7: cr7GAPG, messi: messiGAPG, leader: gapgLeader },
        { label: "MINUTES PER GOAL", cr7: cr7MinG > 0 ? `${cr7MinG} min` : "—", messi: messiMinG > 0 ? `${messiMinG} min` : "—", leader: (messiMinG > 0 && messiMinG < cr7MinG) ? "messi" as const : (cr7MinG > 0 && cr7MinG < messiMinG ? "cr7" as const : "tie" as const) },
      ] as StatRow[],
      section2: [
        { label: "NON-PENALTY GOALS — CAREER", cr7: "792", messi: "803", cr7Sub: "81.2% of total goals", messiSub: "87.6% of total goals", leader: "messi" as const },
        { label: "NPG — EUROPE CLUB", cr7: "695", messi: "718", cr7Sub: "1 per 138 min", messiSub: "1 per 121 min", leader: "messi" as const },
        { label: "NPG — ALL CLUB", cr7: "669", messi: "705", cr7Sub: "1 per 135 min", messiSub: "1 per 112 min", leader: "messi" as const },
        { label: "NPG — LEAGUE", cr7: "475", messi: "495", cr7Sub: "1 per 129 min", messiSub: "1 per 106 min", leader: "messi" as const },
        { label: "NPG — UCL", cr7: "121", messi: "111", cr7Sub: "1 per 135 min", messiSub: "1 per 123 min", leader: "cr7" as const },
        { label: "NPG — INTERNATIONAL", cr7: "123", messi: "98", cr7Sub: "1 per 149 min", messiSub: "1 per 169 min", leader: "cr7" as const },
        { label: "HAT-TRICKS — TOTAL", cr7: "66", messi: "61", cr7Sub: "Every 20.1 games", messiSub: "Every 19.0 games", leader: "cr7" as const },
        { label: "HT — CLUB", cr7: "56", messi: "50", leader: "cr7" as const },
        { label: "HT — LEAGUE", cr7: "45", messi: "38", leader: "cr7" as const },
        { label: "HT — UCL", cr7: "8", messi: "8", leader: "tie" as const },
        { label: "HT — INTERNATIONAL", cr7: "10", messi: "11", leader: "messi" as const },
        { label: "HT INCLUDING A PENALTY", cr7: "29", messi: "14", cr7Sub: "43.9% of HT", messiSub: "23.0% of HT", leader: "cr7" as const },
        { label: "HT WITH WEAK FOOT GOAL", cr7: "34", messi: "25", cr7Sub: "51.5% of HT", messiSub: "41.0% of HT", leader: "cr7" as const },
        { label: "HT WITH HEADED GOAL", cr7: "30", messi: "3", cr7Sub: "45.5% of HT", messiSub: "4.9% of HT", leader: "cr7" as const },
        { label: "HT WITH FREE KICK GOAL", cr7: "14", messi: "8", cr7Sub: "21.2% of HT", messiSub: "13.1% of HT", leader: "cr7" as const },
        { label: "4+ GOALS IN A MATCH", cr7: "11", messi: "8", cr7Sub: "9 x 4, 2 x 5", messiSub: "6 x 4, 2 x 5", leader: "cr7" as const },
        { label: "GOALS INCL YOUTH — SENIOR CLUB", cr7: "830 / 1,097 apps", messi: "794 / 957 apps" },
        { label: "GOALS INCL YOUTH — INT'L", cr7: "145", messi: "123", leader: "cr7" as const },
        { label: "GOALS INCL YOUTH — YOUTH TEAMS", cr7: "18", messi: "27", leader: "messi" as const },
        { label: "GOALS INCL YOUTH — TOTAL", cr7: "993 / 1,364 apps", messi: "944 / 1,214 apps", cr7Sub: "0.73 goals/game", messiSub: "0.78 goals/game", leader: "cr7" as const },
      ] as StatRow[],
      section3: [
        { label: "PENALTIES SCORED / ATTEMPTED", cr7: "183 / 219", messi: "114 / 147", cr7Sub: "83.6% conversion", messiSub: "77.6% conversion", leader: "cr7" as const },
        { label: "PENS — CLUB", cr7: "161 / 187", messi: "89 / 116", cr7Sub: "86.1%", messiSub: "76.7%", leader: "cr7" as const },
        { label: "PENS — LEAGUE", cr7: "125 / 145", messi: "63 / 78", cr7Sub: "86.2%", messiSub: "80.8%", leader: "cr7" as const },
        { label: "PENS — UCL", cr7: "19 / 22", messi: "18 / 23", cr7Sub: "87.0%", messiSub: "78.3%", leader: "cr7" as const },
        { label: "PENS — INTERNATIONAL", cr7: "22 / 32", messi: "25 / 31", cr7Sub: "68.8%", messiSub: "80.6%", leader: "messi" as const },
        { label: "PENALTY SHOOTOUT RECORD", cr7: "12 / 14", messi: "11 / 13", cr7Sub: "85.7%", messiSub: "84.6%", leader: "cr7" as const },
        { label: "PENS AS % OF TOTAL GOALS", cr7: "18.8%", messi: "12.4%", leader: "messi" as const },
        { label: "FREE KICK GOALS — TOTAL", cr7: "65", messi: "72", cr7Sub: "Every 20.4 games", messiSub: "Every 16.1 games", leader: "messi" as const },
        { label: "FK — CLUB", cr7: "54", messi: "60", leader: "messi" as const },
        { label: "FK — LEAGUE", cr7: "39", messi: "46", leader: "messi" as const },
        { label: "FK — UCL", cr7: "12", messi: "5", leader: "cr7" as const },
        { label: "FK — INTERNATIONAL", cr7: "11", messi: "12", leader: "messi" as const },
        { label: "LEAGUE FK ATTEMPTS", cr7: "609", messi: "519", leader: "cr7" as const },
        { label: "LEAGUE FK CONVERSION RATE", cr7: "6.4%", messi: "8.9%", cr7Sub: "39 / 609", messiSub: "46 / 519", leader: "messi" as const },
        { label: "MULTIPLE FKs IN A GAME", cr7: "4 times", messi: "3 times", leader: "cr7" as const },
        { label: "OUTSIDE BOX GOALS (OPEN PLAY)", cr7: "72", messi: "108", cr7Sub: "Every 18.4 games", messiSub: "Every 10.7 games", leader: "messi" as const },
        { label: "OTB — CLUB", cr7: "60", messi: "93", leader: "messi" as const },
        { label: "OTB — LEAGUE", cr7: "46", messi: "64", leader: "messi" as const },
        { label: "OTB — UCL", cr7: "10", messi: "18", leader: "messi" as const },
        { label: "OTB — INTERNATIONAL", cr7: "12", messi: "15", leader: "messi" as const },
        { label: "OTB + FREE KICK COMBINED", cr7: "136", messi: "180", leader: "messi" as const },
      ] as StatRow[],
      section4: [
        { label: "KEY PASSES — TOTAL (Lg+UCL)", cr7: "890", messi: "1,544", cr7Sub: "1.66 per 90", messiSub: "2.49 per 90", leader: "messi" as const },
        { label: "KEY PASSES — LEAGUE", cr7: "677", messi: "1,253", cr7Sub: "1.67 per 90", messiSub: "2.53 per 90", leader: "messi" as const },
        { label: "KEY PASSES — UCL", cr7: "213", messi: "291", cr7Sub: "1.64 per 90", messiSub: "2.35 per 90", leader: "messi" as const },
        { label: "OPEN PLAY KEY PASSES", cr7: "880", messi: "1,226", leader: "messi" as const },
        { label: "SET-PIECE KEY PASSES", cr7: "10", messi: "162", leader: "messi" as const },
        { label: "BIG CHANCES CREATED — TOTAL", cr7: "179", messi: "419", cr7Sub: "0.36 per 90", messiSub: "0.80 per 90", leader: "messi" as const },
        { label: "BIG CHANCES — LEAGUE", cr7: "134", messi: "342", cr7Sub: "0.35 per 90", messiSub: "0.84 per 90", leader: "messi" as const },
        { label: "BIG CHANCES — UCL", cr7: "45", messi: "77", cr7Sub: "0.36 per 90", messiSub: "0.68 per 90", leader: "messi" as const },
        { label: "ACCURATE THROUGHBALLS", cr7: "81", messi: "505", cr7Sub: "0.15 per 90", messiSub: "0.82 per 90", leader: "messi" as const },
        { label: "SUCCESSFUL DRIBBLES", cr7: "1,723", messi: "3,286", cr7Sub: "2.00 per 90", messiSub: "4.46 per 90", leader: "messi" as const },
      ] as StatRow[],
      section5: [
        { label: "TOTAL SHOTS (Lg+UCL since 09/10)", cr7: "3,447", messi: "3,139", leader: "cr7" as const },
        { label: "SHOTS PER GOAL", cr7: "6.43", messi: "5.45", leader: "messi" as const },
        { label: "xG — LEAGUE SINCE 14/15", cr7: "229.38", messi: "219.91", leader: "cr7" as const },
        { label: "ACTUAL GOALS vs xG", cr7: "234", messi: "253", cr7Sub: "xG: 229.38", messiSub: "xG: 219.91", leader: "messi" as const },
        { label: "xG OVERPERFORMANCE", cr7: "+4.62", messi: "+33.09", cr7Sub: "Scored 4.62 more than expected", messiSub: "Scored 33.09 more than expected", leader: "messi" as const },
        { label: "xA — LEAGUE SINCE 14/15", cr7: "52.08", messi: "129.86", leader: "messi" as const },
        { label: "ACTUAL ASSISTS vs xA", cr7: "57", messi: "128", cr7Sub: "xA: 52.08", messiSub: "xA: 129.86", leader: "messi" as const },
        { label: "xA DIFFERENCE", cr7: "+4.92", messi: "-1.86", cr7Sub: "Overperforming", messiSub: "Slightly under", leader: "cr7" as const },
        { label: "SHOTS ON TARGET % (UCL)", cr7: "40.0%", messi: "46.4%", leader: "messi" as const },
      ] as StatRow[],
      section6: [
        { label: "AVERAGE MATCH RATING — OVERALL", cr7: "7.90", messi: "8.48", cr7Sub: "Lg+UCL since 09/10", messiSub: "Lg+UCL since 09/10", leader: "messi" as const },
        { label: "COMPS AVERAGED >8.0", cr7: "12 / 48", messi: "30 / 47", cr7Sub: "25% of comps", messiSub: "64% of comps", leader: "messi" as const },
        { label: "LEAGUE AVG RATING", cr7: "7.88", messi: "8.57", cr7Sub: "6 / 28 seasons >8.0", messiSub: "19 / 27 seasons >8.0", leader: "messi" as const },
        { label: "UCL AVG RATING", cr7: "7.75", messi: "8.23", cr7Sub: "6 / 27 seasons >8.0", messiSub: "11 / 26 seasons >8.0", leader: "messi" as const },
        { label: "MAN OF THE MATCH — TOTAL", cr7: "168", messi: "333", cr7Sub: "Lg+UCL since 09/10", messiSub: "Lg+UCL since 09/10", leader: "messi" as const },
        { label: "MOTM — % OF MATCHES", cr7: "30%", messi: "51%", cr7Sub: "168 / 561 matches", messiSub: "333 / 657 matches", leader: "messi" as const },
        { label: "MOTM — LEAGUE", cr7: "128", messi: "266", cr7Sub: "30% of matches", messiSub: "50% of matches", leader: "messi" as const },
        { label: "MOTM — UCL", cr7: "40", messi: "67", cr7Sub: "31% of matches", messiSub: "52% of matches", leader: "messi" as const },
        { label: "AERIAL DUELS WON (Lg+UCL)", cr7: "737", messi: "121", cr7Sub: "1.38 per 90", messiSub: "0.20 per 90", leader: "cr7" as const },
      ] as StatRow[],
      section7: [
        { label: "EL CLASICO — APPS", cr7: "30", messi: "45", leader: "messi" as const },
        { label: "EL CLASICO — GOALS", cr7: "18", messi: "26", leader: "messi" as const },
        { label: "EL CLASICO — ASSISTS", cr7: "1", messi: "14", leader: "messi" as const },
        { label: "EL CLASICO — G+A", cr7: "19", messi: "40", cr7Sub: "Every 133 min", messiSub: "Every 98 min", leader: "messi" as const },
        { label: "EL CLASICO — SHOTS", cr7: "106", messi: "106", leader: "tie" as const },
        { label: "EL CLASICO — SHOTS ON TARGET %", cr7: "42.5%", messi: "43.4%", leader: "messi" as const },
        { label: "EL CLASICO — SUCCESSFUL DRIBBLES", cr7: "45", messi: "129", leader: "messi" as const },
        { label: "EL CLASICO — KEY PASSES", cr7: "12", messi: "59", leader: "messi" as const },
        { label: "EL CLASICO — AERIAL DUELS", cr7: "42", messi: "5", leader: "cr7" as const },
        { label: "EL CLASICO — MOTM", cr7: "1", messi: "13", leader: "messi" as const },
        { label: "EL CLASICO — AVG RATING", cr7: "7.20", messi: "7.87", leader: "messi" as const },
        { label: "UCL — APPS", cr7: "183", messi: "163", leader: "cr7" as const },
        { label: "UCL — GOALS", cr7: "140", messi: "129", leader: "cr7" as const },
        { label: "UCL — ASSISTS", cr7: "41", messi: "40", leader: "cr7" as const },
        { label: "UCL — MINUTES PER GOAL", cr7: "113.9 min", messi: "105.2 min", leader: "messi" as const },
        { label: "UCL — GOALS PER GAME", cr7: "0.77", messi: "0.79", leader: "messi" as const },
        { label: "UCL — HAT-TRICKS", cr7: "8", messi: "8", leader: "tie" as const },
        { label: "UCL — FREE KICK GOALS", cr7: "12", messi: "5", leader: "cr7" as const },
        { label: "UCL — HEADERS", cr7: "25", messi: "4", leader: "cr7" as const },
        { label: "UCL — SUCCESSFUL DRIBBLES", cr7: "436", messi: "687", leader: "messi" as const },
        { label: "UCL — KEY PASSES", cr7: "274", messi: "345", leader: "messi" as const },
        { label: "UCL — AERIAL DUELS WON", cr7: "208", messi: "35", leader: "cr7" as const },
        { label: "UCL — MOTM", cr7: "44", messi: "75", leader: "messi" as const },
        { label: "UCL — AVG RATING", cr7: "7.75", messi: "8.23", leader: "messi" as const },
        { label: "UCL GROUP STAGE — GOALS", cr7: "73", messi: "80", leader: "messi" as const },
        { label: "UCL GROUP STAGE — ASSISTS", cr7: "26", messi: "28", leader: "messi" as const },
        { label: "UCL GROUP STAGE — MOTM", cr7: "25", messi: "46", leader: "messi" as const },
        { label: "UCL GROUP STAGE — AVG RATING", cr7: "7.81", messi: "8.40", leader: "messi" as const },
        { label: "UCL KNOCKOUTS — GOALS", cr7: "67", messi: "49", leader: "cr7" as const },
        { label: "UCL KNOCKOUTS — ASSISTS", cr7: "15", messi: "12", leader: "cr7" as const },
        { label: "UCL KNOCKOUTS — G+A", cr7: "82", messi: "61", cr7Sub: "Every 92 min", messiSub: "Every 109 min", leader: "cr7" as const },
        { label: "UCL KNOCKOUTS — HAT-TRICKS", cr7: "4", messi: "2", leader: "cr7" as const },
        { label: "UCL KNOCKOUTS — MOTM", cr7: "19", messi: "29", leader: "messi" as const },
        { label: "UCL KNOCKOUTS — AVG RATING", cr7: "7.60", messi: "8.09", leader: "messi" as const },
        { label: "UCL FINALS — APPS", cr7: "6", messi: "3", leader: "cr7" as const },
        { label: "UCL FINALS — GOALS", cr7: "4", messi: "2", leader: "cr7" as const },
        { label: "UCL FINALS — ASSISTS", cr7: "1", messi: "0", leader: "cr7" as const },
        { label: "UCL FINALS — AVG RATING", cr7: "7.75", messi: "8.61", leader: "messi" as const },
        { label: "FINALS (CLUB+COUNTRY) — APPS", cr7: "41", messi: "51", leader: "messi" as const },
        { label: "FINALS — GOALS", cr7: "25", messi: "35", leader: "messi" as const },
        { label: "FINALS — ASSISTS", cr7: "2", messi: "17", leader: "messi" as const },
        { label: "FINALS — G+A", cr7: "27", messi: "52", cr7Sub: "Every 137 min", messiSub: "Every 90 min", leader: "messi" as const },
        { label: "FINALS — GOALS PER GAME", cr7: "0.61", messi: "0.69", leader: "messi" as const },
        { label: "FINALS — MOTM", cr7: "3", messi: "12", leader: "messi" as const },
        { label: "FINALS — AVG RATING", cr7: "7.23", messi: "8.16", leader: "messi" as const },
        { label: "FINALS — CLUB: APPS / GOALS / ASSISTS", cr7: "37 / 24 / 2", messi: "43 / 33 / 15", leader: "messi" as const },
        { label: "FINALS — INT'L: APPS / GOALS / ASSISTS", cr7: "4 / 1 / 0", messi: "8 / 2 / 2", leader: "messi" as const },
        { label: "FINALS — HEADERS", cr7: "7", messi: "2", leader: "cr7" as const },
        { label: "FINALS — FREE KICK GOALS", cr7: "1", messi: "3", leader: "messi" as const },
        { label: "FINALS — HAT-TRICKS", cr7: "1", messi: "1", leader: "tie" as const },
        { label: "UCL RECORDS — MOST GOALS", cr7: "140 (Record)", messi: "129", leader: "cr7" as const },
        { label: "UCL RECORDS — MOST ASSISTS", cr7: "41 (Record)", messi: "40", leader: "cr7" as const },
        { label: "UCL RECORDS — MOST TOP SCORER AWARDS", cr7: "7 (Record)", messi: "6", leader: "cr7" as const },
        { label: "UCL RECORDS — MOST CONSECUTIVE SEASONS SCORED", cr7: "16", messi: "18 (Record)", leader: "messi" as const },
      ] as StatRow[],
    }
  }, [season])

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <h2 className="section-title text-center mb-2">ADVANCED STATS</h2>
      <p className="text-center text-[11px] text-[#757575] mb-8">Deep analytical breakdown — every stat from messivsronaldo.app detailed stats</p>

      {/* ── SEASON FILTER ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card mb-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#ffd600" }} />
          <h3 className="text-[12px] tracking-widest" style={{ fontFamily: "Oswald, sans-serif", color: "#ffd600" }}>FILTER BY SEASON</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {seasonFilters.map(([s, label]) => (
            <FilterBtn key={s} label={label} active={season === s} onClick={() => setSeason(s)} />
          ))}
        </div>
        <div className="mt-3 px-3 py-2 rounded text-[11px]" style={{ background: "#252525", border: "1px solid #333", fontFamily: "Oswald, sans-serif", color: "#ffd600" }}>
          VIEWING: {seasonLabels[season]?.toUpperCase() ?? "CAREER TOTALS"} — Detailed breakdowns below are career totals from messivsronaldo.app
        </div>
      </motion.div>

      {/* ── 1. SEASON STATS ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card mb-6">
        <SectionHeader num={1} title="SEASON STATS" sub="Goals, assists, appearances, and rates for the selected season — All Competitions" />
        <StatTable rows={rows.section1} />
      </motion.div>

      {/* ── 2. SCORING BREAKDOWN ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card mb-6">
        <SectionHeader num={2} title="SCORING BREAKDOWN" sub="Non-penalty goals, hat-tricks (with composition), goals including youth — All Time Career" />
        <StatTable rows={rows.section2} />
      </motion.div>

      {/* ── 3. SET PIECES & SPECIALTY GOALS ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card mb-6">
        <SectionHeader num={3} title="SET PIECES & SPECIALTY GOALS" sub="Penalties (by comp, shootouts), free kicks (by comp, conversion), outside box (by comp) — All Time Career" />
        <StatTable rows={rows.section3} />
      </motion.div>

      {/* ── 4. PLAYMAKING & CREATIVITY ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card mb-6">
        <SectionHeader num={4} title="PLAYMAKING & CREATIVITY" sub="Key passes (league/UCL, open play/set piece), big chances, throughballs, dribbles — Lg+UCL since 09/10" />
        <StatTable rows={rows.section4} />
      </motion.div>

      {/* ── 5. EFFICIENCY & EXPECTED ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card mb-6">
        <SectionHeader num={5} title="EFFICIENCY & EXPECTED" sub="Shots, xG overperformance, xA difference — League since 14/15, UCL since 09/10" />
        <StatTable rows={rows.section5} />
      </motion.div>

      {/* ── 6. RATINGS & PHYSICAL ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card mb-6">
        <SectionHeader num={6} title="RATINGS & PHYSICAL" sub="Average match ratings (overall/league/UCL), Man of the Match (total/league/UCL/%), aerial duels — Lg+UCL since 09/10" />
        <StatTable rows={rows.section6} />
      </motion.div>

      {/* ── 7. BIG STAGES ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="stat-card mb-6">
        <SectionHeader num={7} title="BIG STAGES" sub="El Clasico (full breakdown), UCL (overall/groups/knockouts/finals), Finals (club & country), UCL records" />
        <StatTable rows={rows.section7} />
      </motion.div>

      <div className="mt-8 pt-4 text-center text-[10px] text-[#555]" style={{ borderTop: "1px solid #2a2a2a" }}>
        ADVANCED STATS · SEASON DATA FROM MESSIVSRONALDO.APP · UPDATED JUN 28, 2026
      </div>
    </div>
  )
}
