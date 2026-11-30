import { useEffect, useState } from 'react'
import { getSetting, listOrdered } from '../lib/firebase'
import AnnouncementCard from '../components/AnnouncementCard'
import PageHeader from '../components/PageHeader'

export default function Home() {
  const [title, setTitle] = useState('')
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getSetting('announcements_title'), listOrdered('announcements')])
      .then(([t, a]) => {
        if (t) setTitle(t)
        setAnnouncements(a)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-14">
      <PageHeader title={title} />
      {loading ? (
        <div className="flex flex-col gap-5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-3xl h-28 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {announcements.map((a) => (
            <AnnouncementCard key={a.id} body={a.body} />
          ))}
        </div>
      )}
    </main>
  )
}
