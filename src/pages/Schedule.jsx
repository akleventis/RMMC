import { useEffect, useState } from 'react'
import { listOrdered } from '../lib/firebase'
import { defaultYear, scheduleYears } from '../lib/years'
import ScheduleTable from '../components/ScheduleTable'
import YearTabs from '../components/YearTabs'
import PageHeader from '../components/PageHeader'

export default function Schedule() {
  const [year, setYear] = useState(defaultYear)
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listOrdered('schedule')
      .then(setRows, () => {})
      .finally(() => setLoading(false))
  }, [])

  const yearRows = rows.filter((r) => r.year === year)

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-14">
      <PageHeader title="Tournament Schedule" />
      <YearTabs years={scheduleYears} value={year} onChange={setYear} />
      {loading ? (
        <div className="glass rounded-3xl h-80 animate-pulse" />
      ) : (
        yearRows.length ? <ScheduleTable rows={yearRows} /> : <p className="glass rounded-3xl px-6 py-10 text-center text-muted">No events scheduled yet.</p>
      )}
    </main>
  )
}
