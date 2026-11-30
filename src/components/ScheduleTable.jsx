export default function ScheduleTable({ rows }) {
  return (
    <ul className="glass rounded-3xl overflow-hidden divide-y divide-black/[0.06]">
      {rows.map((row) => (
        <li key={row.id} className="flex items-center gap-4 px-5 sm:px-6 py-4 min-h-[64px]">
          <span className={`w-24 sm:w-32 shrink-0 font-semibold tabular-nums ${row.completed ? 'text-ink/35' : 'text-green'}`}>
            {row.event_date}
          </span>
          <span className={`flex-1 ${row.completed ? 'text-ink/35 line-through' : 'text-ink'}`}>
            {row.event_name}
          </span>
          {row.completed && (
            <svg className="w-5 h-5 shrink-0 text-green/50" viewBox="0 0 20 20" fill="currentColor" aria-label="Completed">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z" clipRule="evenodd" />
            </svg>
          )}
        </li>
      ))}
    </ul>
  )
}
