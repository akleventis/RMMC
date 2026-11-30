export default function AnnouncementCard({ body }) {
  // Split on blank lines for intentional paragraphs.
  // Single newlines (e.g. from pasting wrapped text) become spaces.
  const paragraphs = body
    .split(/\n\n+/)
    .map((p) => p.replace(/\n/g, ' ').trim())
    .filter(Boolean)

  return (
    <article className="glass rounded-3xl px-6 sm:px-8 py-6 sm:py-7">
      {paragraphs.map((p, i) => (
        <p key={i} className={`text-ink/90 leading-relaxed text-[17px] sm:text-lg${i > 0 ? ' mt-4' : ''}`}>
          {p}
        </p>
      ))}
    </article>
  )
}
