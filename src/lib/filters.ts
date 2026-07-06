import { SeasonStats, GoalFilterState } from "./types"

export function filterSeasonStats(
  stats: SeasonStats[],
  filters: GoalFilterState
): { messi: SeasonStats[]; ronaldo: SeasonStats[] } {
  let filtered = stats

  if (filters.competition !== "all") {
    if (filters.competition === "top5") {
      filtered = filtered.filter((s) => s.competition_type === "top5_league")
    } else if (filters.competition === "ucl") {
      filtered = filtered.filter((s) => s.competition_type === "ucl")
    } else if (filters.competition === "intl") {
      filtered = filtered.filter(
        (s) =>
          s.competition_type === "intl_competitive" ||
          s.competition_type === "intl_friendly"
      )
    } else if (filters.competition === "domestic_cup") {
      filtered = filtered.filter((s) => s.competition_type === "cup")
    } else if (filters.competition === "other_league") {
      filtered = filtered.filter((s) => s.competition_type === "other_league")
    }
  }

  if (filters.timePeriod === "pre30") {
    const cutoff = filters.goalType === "ronaldo" ? "2014-2015" : "2016-2017"
    filtered = filtered.filter((s) => s.season <= cutoff)
  } else if (filters.timePeriod === "post30") {
    const cutoff = filters.goalType === "ronaldo" ? "2015-2016" : "2017-2018"
    filtered = filtered.filter((s) => s.season >= cutoff)
  }

  const [startYear, endYear] = filters.yearRange
  const startSeasonStr = `${startYear}-${String(startYear + 1).slice(-2)}`
  const endSeasonStr = `${endYear}-${String(endYear + 1).slice(-2)}`
  filtered = filtered.filter(
    (s) => s.season >= startSeasonStr && s.season <= endSeasonStr
  )

  return { messi: filtered, ronaldo: filtered }
}

export function aggregateStats(stats: SeasonStats[], goalType: string) {
  if (goalType === "all") {
    return stats.reduce(
      (acc, s) => ({
        goals: acc.goals + s.goals,
        apps: acc.apps + s.apps,
        minutes: acc.minutes + s.minutes,
        assists: acc.assists + s.assists,
        penalties: acc.penalties + s.penalties,
        free_kicks: acc.free_kicks + s.free_kicks,
        headers: acc.headers + s.headers,
      }),
      { goals: 0, apps: 0, minutes: 0, assists: 0, penalties: 0, free_kicks: 0, headers: 0 }
    )
  }

  if (goalType === "open_play") {
    return stats.reduce(
      (acc, s) => ({
        goals: acc.goals + (s.goals - s.penalties - s.free_kicks),
        apps: acc.apps + s.apps,
        minutes: acc.minutes + s.minutes,
        assists: acc.assists + s.assists,
        penalties: 0,
        free_kicks: 0,
        headers: 0,
      }),
      { goals: 0, apps: 0, minutes: 0, assists: 0, penalties: 0, free_kicks: 0, headers: 0 }
    )
  }

  return stats.reduce(
    (acc, s) => ({
      goals: acc.goals + (s as any)[goalType] || 0,
      apps: acc.apps + s.apps,
      minutes: acc.minutes + s.minutes,
      assists: acc.assists + s.assists,
      penalties: acc.penalties + s.penalties,
      free_kicks: acc.free_kicks + s.free_kicks,
      headers: acc.headers + s.headers,
    }),
    { goals: 0, apps: 0, minutes: 0, assists: 0, penalties: 0, free_kicks: 0, headers: 0 }
  )
}

export function goalsPerSeason(stats: SeasonStats[]) {
  const seasonMap = new Map<string, number>()
  for (const s of stats) {
    seasonMap.set(s.season, (seasonMap.get(s.season) || 0) + s.goals)
  }
  return Array.from(seasonMap.entries())
    .map(([season, goals]) => ({ season, goals }))
    .sort((a, b) => a.season.localeCompare(b.season))
}

export function competitionBreakdown(stats: SeasonStats[]) {
  const compMap = new Map<string, number>()
  for (const s of stats) {
    const key = s.competition
    compMap.set(key, (compMap.get(key) || 0) + s.goals)
  }
  return Array.from(compMap.entries())
    .map(([competition, goals]) => ({ competition, goals }))
    .sort((a, b) => b.goals - a.goals)
}
