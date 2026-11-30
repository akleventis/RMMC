const thisYear = new Date().getFullYear()

export const scheduleYears = [thisYear, thisYear + 1]

// last tournament is dec 12, so from dec 13 on default to next season
export const defaultYear = new Date() >= new Date(thisYear, 11, 13) ? thisYear + 1 : thisYear
