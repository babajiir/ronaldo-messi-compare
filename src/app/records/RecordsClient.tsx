"use client"

import { motion } from "framer-motion"

interface Record {
  record: string
  cr7: string
  messi: string
  leader: "cr7" | "messi" | "tie"
}

const records: Record[] = [
  { record: "Career Goals (Official)", cr7: "975", messi: "916", leader: "cr7" },
  { record: "Career Assists (Official)", cr7: "261", messi: "414", leader: "messi" },
  { record: "International Goals", cr7: "143", messi: "122", leader: "cr7" },
  { record: "Ballon d'Or Awards", cr7: "5", messi: "8", leader: "messi" },
  { record: "European Golden Shoes", cr7: "4", messi: "6", leader: "messi" },
  { record: "Champions League Goals", cr7: "140", messi: "129", leader: "cr7" },
  { record: "Champions League Titles", cr7: "5", messi: "4", leader: "cr7" },
  { record: "League Titles", cr7: "7", messi: "12", leader: "messi" },
  { record: "Hat-tricks (Career)", cr7: "66", messi: "61", leader: "cr7" },
  { record: "Hat-tricks (UCL)", cr7: "8", messi: "8", leader: "tie" },
  { record: "Free Kick Goals", cr7: "65", messi: "71", leader: "messi" },
  { record: "Penalty Goals", cr7: "183", messi: "114", leader: "cr7" },
  { record: "World Cup Goals", cr7: "10", messi: "18", leader: "messi" },
  { record: "World Cup Titles", cr7: "0", messi: "1", leader: "messi" },
  { record: "Copa America / Euros Titles", cr7: "1", messi: "4", leader: "messi" },
  { record: "Club Goals (All-time)", cr7: "832", messi: "794", leader: "cr7" },
  { record: "Most Goals in a Calendar Year", cr7: "69", messi: "91", leader: "messi" },
  { record: "Most Assists in a Calendar Year", cr7: "26", messi: "36", leader: "messi" },
  { record: "Champions League Titles (as starter)", cr7: "5", messi: "4", leader: "cr7" },
  { record: "Career Matches", cr7: "1,327", messi: "1,158", leader: "cr7" },
]

export default function RecordsClient() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <h2 className="section-title text-center mb-10">RECORDS & ACHIEVEMENTS</h2>

      {/* Table Header */}
      <div
        className="grid grid-cols-[2fr_1fr_1fr] gap-4 px-4 py-3 mb-2"
        style={{
          fontFamily: "Oswald, sans-serif",
          textTransform: "uppercase",
          fontSize: "11px",
          letterSpacing: "0.15em",
          color: "#9e9e9e",
        }}
      >
        <div>RECORD</div>
        <div className="text-center">CR7</div>
        <div className="text-center">MESSI</div>
      </div>

      {/* Rows */}
      <div className="space-y-1">
        {records.map((rec, i) => (
          <motion.div
            key={rec.record}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="grid grid-cols-[2fr_1fr_1fr] gap-4 px-4 py-3 rounded items-center"
            style={{ background: i % 2 === 0 ? "#1a1a1a" : "transparent" }}
          >
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background:
                    rec.leader === "cr7"
                      ? "#e53935"
                      : rec.leader === "messi"
                        ? "#42a5f5"
                        : "#9e9e9e",
                }}
              />
              <span className="text-[13px] text-[#ccc]">{rec.record}</span>
            </div>
            <div
              className="text-center display-title text-[18px]"
              style={{
                color: rec.leader === "cr7" ? "#e53935" : "#9e9e9e",
              }}
            >
              {rec.cr7}
            </div>
            <div
              className="text-center display-title text-[18px]"
              style={{
                color: rec.leader === "messi" ? "#42a5f5" : "#9e9e9e",
              }}
            >
              {rec.messi}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
