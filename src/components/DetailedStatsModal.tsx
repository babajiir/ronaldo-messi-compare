"use client"

import { motion, AnimatePresence } from "framer-motion"

interface Stat {
  label: string
  messi: string
  cr7: string
  messiLabel?: string
  cr7Label?: string
  note?: string
  leader?: "messi" | "cr7"
}

interface Section {
  title: string
  stats: Stat[]
}

const sections: Section[] = [
  {
    title: "Goal Contributions",
    stats: [
      { label: "GOALS", messi: "916", cr7: "975", leader: "cr7" },
      { label: "ASSISTS", messi: "414", cr7: "261", leader: "messi" },
      { label: "APPEARANCES", messi: "1,158", cr7: "1,327", leader: "cr7" },
      { label: "MINUTES PLAYED", messi: "95,195", cr7: "108,521", leader: "cr7" },
      { label: "GOALS PER GAME", messi: "0.79", cr7: "0.73", leader: "messi" },
      { label: "MINUTES PER GOAL", messi: "104", cr7: "111", leader: "messi" },
      { label: "MINS PER GOAL/ASSIST", messi: "72", cr7: "88", leader: "messi" },
      { label: "HAT-TRICKS", messi: "61", cr7: "66", leader: "cr7" },
    ],
  },
  {
    title: "Goals By Type",
    stats: [
      { label: "PENALTIES", messi: "114", cr7: "183", messiLabel: "114/146", cr7Label: "183/219", note: "not including shootouts", leader: "cr7" },
      { label: "FREE KICK GOALS", messi: "71", cr7: "65", leader: "messi" },
      { label: "OUTSIDE THE BOX", messi: "108", cr7: "72", note: "not including free kick goals", leader: "messi" },
      { label: "INSIDE THE BOX", messi: "623", cr7: "655", note: "not including penalty goals", leader: "cr7" },
      { label: "LEFT FOOT", messi: "769", cr7: "185", leader: "messi" },
      { label: "RIGHT FOOT", messi: "112", cr7: "630", leader: "cr7" },
      { label: "HEADERS", messi: "31", cr7: "157", leader: "cr7" },
      { label: "OTHER BODY PART", messi: "4", cr7: "3", leader: "messi" },
    ],
  },
  {
    title: "Performance Stats",
    stats: [
      { label: "SHOTS", messi: "4,218", cr7: "5,299", leader: "cr7" },
      { label: "SHOTS ON TARGET", messi: "1,935", cr7: "2,134", leader: "cr7" },
      { label: "% OF SHOTS ON TARGET", messi: "45.9%", cr7: "40.3%", leader: "messi" },
      { label: "SUCCESSFUL DRIBBLES", messi: "4,062", cr7: "1,958", leader: "messi" },
      { label: "KEY PASSES", messi: "2,086", cr7: "1,308", leader: "messi" },
      { label: "BIG CHANCES CREATED", messi: "595", cr7: "252", leader: "messi" },
      { label: "AERIAL DUELS", messi: "168", cr7: "1,066", leader: "cr7" },
      { label: "PENALTY CONVERSION", messi: "78.1%", cr7: "83.6%", leader: "cr7" },
      { label: "FREE KICK ATTEMPTS", messi: "749", cr7: "851", leader: "cr7" },
      { label: "MAN OF THE MATCH", messi: "401", cr7: "203", leader: "messi" },
      { label: "AVG MATCH RATING", messi: "8.43", cr7: "7.78", leader: "messi" },
    ],
  },
]

interface Props {
  open: boolean
  onClose: () => void
}

export default function DetailedStatsModal({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto"
          style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-[1000px] my-6 mx-4 rounded-xl overflow-hidden"
            style={{ background: "#1a1a1a" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 px-6 py-5 flex items-center justify-between" style={{ background: "#1a1a1a", borderBottom: "1px solid #2a2a2a" }}>
              <div className="flex-1 text-center">
                <div className="text-[10px] tracking-[0.3em] text-[#757575] mb-1" style={{ fontFamily: "Oswald, sans-serif" }}>
                  ALL COMPETITIONS
                </div>
                <h2 className="display-title text-[20px] text-white">
                  ALL TIME CAREER
                </h2>
                <div className="text-[10px] tracking-[0.2em] text-[#555] mt-1" style={{ fontFamily: "Oswald, sans-serif" }}>
                  DETAILED STATISTICS
                </div>
              </div>
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold transition-colors"
                style={{ background: "#ffd600", color: "#121212" }}
              >
                ×
              </button>
            </div>

            {/* Player Names */}
            <div className="grid grid-cols-2 px-6 pb-4">
              <div className="text-center">
                <span className="display-title text-[16px]" style={{ color: "#42a5f5" }}>Lionel Messi</span>
              </div>
              <div className="text-center">
                <span className="display-title text-[16px]" style={{ color: "#e53935" }}>Cristiano Ronaldo</span>
              </div>
            </div>

            {/* Sections */}
            <div className="px-6 pb-8 space-y-8">
              {sections.map((section) => (
                <div key={section.title}>
                  {/* Section Header */}
                  <div className="text-center mb-4">
                    <span
                      className="inline-block px-4 py-1.5 rounded-full text-[11px] tracking-widest"
                      style={{
                        fontFamily: "Oswald, sans-serif",
                        textTransform: "uppercase",
                        background: "#252525",
                        color: "#9e9e9e",
                        border: "1px solid #333",
                      }}
                    >
                      {section.title}
                    </span>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {section.stats.map((stat) => (
                      <div key={stat.label} className="rounded-lg overflow-hidden" style={{ background: "#222", border: "1px solid #2a2a2a" }}>
                        <div className="text-center py-2 px-2 text-[9px] tracking-[0.15em] text-[#757575]" style={{ fontFamily: "Oswald, sans-serif", textTransform: "uppercase", borderBottom: "1px solid #2a2a2a" }}>
                          {stat.label}
                        </div>
                        <div className="grid grid-cols-2">
                          <div
                            className="text-center py-3 px-2"
                            style={{
                              background: stat.leader === "messi" ? "rgba(66,165,245,0.15)" : "transparent",
                            }}
                          >
                            <div className="display-title text-[22px]" style={{ color: stat.leader === "messi" ? "#42a5f5" : "#ccc" }}>
                              {stat.messiLabel || stat.messi}
                            </div>
                            <div className="text-[8px] tracking-widest mt-0.5" style={{ fontFamily: "Oswald, sans-serif", color: "#42a5f5" }}>
                              MESSI {stat.leader === "messi" && <span style={{ color: "#ffd600" }}>★</span>}
                            </div>
                          </div>
                          <div
                            className="text-center py-3 px-2"
                            style={{
                              background: stat.leader === "cr7" ? "rgba(229,57,53,0.15)" : "transparent",
                            }}
                          >
                            <div className="display-title text-[22px]" style={{ color: stat.leader === "cr7" ? "#e53935" : "#ccc" }}>
                              {stat.cr7Label || stat.cr7}
                            </div>
                            <div className="text-[8px] tracking-widest mt-0.5" style={{ fontFamily: "Oswald, sans-serif", color: "#e53935" }}>
                              RONALDO {stat.leader === "cr7" && <span style={{ color: "#ffd600" }}>★</span>}
                            </div>
                          </div>
                        </div>
                        {stat.note && (
                          <div className="text-center py-1 text-[8px] text-[#555]" style={{ borderTop: "1px solid #2a2a2a" }}>
                            {stat.note}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 text-center text-[10px] text-[#555]" style={{ borderTop: "1px solid #2a2a2a" }}>
              Stats updated June 2026 · All competitions including club friendlies excluded
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
