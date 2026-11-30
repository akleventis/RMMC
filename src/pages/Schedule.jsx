import { useEffect, useState } from 'react'
import { getSetting, listOrdered } from '../lib/firebase'
import ScheduleTable from '../components/ScheduleTable'
import YearTabs from '../components/YearTabs'

const thisYear = new Date().getFullYear()
const years = [thisYear, thisYear + 1]

export default function Schedule() {
  const [year, setYear] = useState(thisYear)
  const [rows, setRows] = useState([])
  const [titles, setTitles] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([listOrdered('schedule'), ...years.map((y) => getSetting(`schedule_title_${y}`))])
      .then(([s, ...t]) => {
        setRows(s)
        setTitles(Object.fromEntries(years.map((y, i) => [y, t[i]])))
      })
      .finally(() => setLoading(false))
  }, [])

  const visibleYears = years.filter((y) => y === thisYear || rows.some((r) => r.year === y))

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 sm:py-16">
      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-5xl text-green tracking-tight leading-tight mb-3">
          {loading ? '' : titles[year] || `${year} Tournament Schedule`}
        </h1>
        <div className="h-[3px] w-14 bg-gold rounded-full" />
      </div>
      {visibleYears.length > 1 && <YearTabs years={visibleYears} value={year} onChange={setYear} />}
      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-card rounded-xl h-14 animate-pulse opacity-60" />
          ))}
        </div>
      ) : (
        <ScheduleTable rows={rows.filter((r) => r.year === year)} />
      )}
    </div>
  )
}
