import { useEffect, useState } from 'react'
import { listOrdered } from '../lib/firebase'
import PageHeader from '../components/PageHeader'

export default function Standings() {
  const [links, setLinks] = useState([])

  useEffect(() => {
    listOrdered('links').then(setLinks, () => {})
  }, [])

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-16 sm:pt-8">
      <PageHeader title="Resources" />
      {links.length === 0 ? (
        <p className="glass rounded-3xl px-6 py-10 text-center text-muted">No resources have been added yet.</p>
      ) : (
        <ul className="glass rounded-3xl overflow-hidden divide-y divide-black/[0.06]">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                className="group flex items-center gap-3 px-5 sm:px-6 py-5 text-[17px] font-medium text-green hover:bg-white/60 active:bg-white/80 transition-colors"
              >
                <span className="underline decoration-green/35 underline-offset-4 group-hover:decoration-green">{link.label}</span>
                <svg className="w-4 h-4 shrink-0 text-green/70" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
