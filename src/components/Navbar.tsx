"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const tabs = [
  { label: "OVERVIEW", href: "/" },
  { label: "GOALS", href: "/goals" },
  { label: "TROPHIES", href: "/trophies" },
  { label: "ADVANCED", href: "/advanced" },
  { label: "CLUB CAREER", href: "/club-career" },
  { label: "INTERNATIONAL", href: "/international" },
  { label: "RECORDS", href: "/records" },
  { label: "TIME MACHINE", href: "/time-machine" },
  { label: "HEAT MAP", href: "/heat-map" },
  { label: "CLUTCH", href: "/clutch" },
]

export default function Navbar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <nav className="sticky top-0 z-50" style={{ background: "#121212", borderBottom: "1px solid #2a2a2a" }}>
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="display-title text-[18px] tracking-wide text-white">
            CR7<span style={{ color: "#ffd600" }}> vs </span>Messi
          </Link>

          <div className="flex items-center gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const active = isActive(tab.href)
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className="relative px-3 py-4 text-[11px] font-semibold tracking-widest whitespace-nowrap transition-colors"
                  style={{
                    color: active ? "#ffd600" : "#9e9e9e",
                    fontFamily: "Oswald, sans-serif",
                    textTransform: "uppercase",
                  }}
                >
                  {tab.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{ background: "#ffd600" }}
                    />
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
