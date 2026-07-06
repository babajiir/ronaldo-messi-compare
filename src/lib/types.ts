export interface SeasonStats {
  season: string
  club: string
  competition: string
  competition_type: string
  goals: number
  apps: number
  minutes: number
  penalties: number
  free_kicks: number
  headers: number
  assists: number
}

export interface CareerStats {
  lionel_messi: SeasonStats[]
  cristiano_ronaldo: SeasonStats[]
}

export interface GoalFilterState {
  competition: string
  timePeriod: string
  goalType: string
  context: string
  yearRange: [number, number]
}

export interface Trophy {
  competition: string
  year: number
  count: number
  category: string
}

export interface PlayerTrophies {
  lionel_messi: Trophy[]
  cristiano_ronaldo: Trophy[]
}

export interface Teammate {
  name: string
  seasons: string[]
  club: string
  matchesTogether: number
}

export interface TeammateData {
  lionel_messi: Teammate[]
  cristiano_ronaldo: Teammate[]
  mutual: Teammate[]
}

export interface AssistPair {
  assister: string
  receiver: string
  count: number
}

export interface ClutchStats {
  lionel_messi: {
    knockout_goals: number
    knockout_assists: number
    final_goals: number
    final_assists: number
    late_goals: number
    ucl_knockout_goals: number
    el_clasico_goals: number
    el_clasico_assists: number
    el_clasico_wins: number
    el_clasico_matches: number
  }
  cristiano_ronaldo: {
    knockout_goals: number
    knockout_assists: number
    final_goals: number
    final_assists: number
    late_goals: number
    ucl_knockout_goals: number
    el_clasico_goals: number
    el_clasico_assists: number
    el_clasico_wins: number
    el_clasico_matches: number
  }
}

export interface Award {
  award: string
  year: number
  winner: string
}

export interface GoatCategory {
  id: string
  label: string
  messiValue: number
  ronaldoValue: number
  unit: string
  defaultWeight: number
}

export interface TimelineEvent {
  year: number
  player: "messi" | "ronaldo" | "both"
  event: string
  category: "debut" | "transfer" | "trophy" | "award" | "milestone" | "record"
}
