export default function PageHeader({ title }) {
  return (
    <h1 className="text-[28px] sm:text-4xl font-bold tracking-tight leading-[1.15] text-ink mb-6 sm:mb-8 min-h-[1.1em]">
      {title}
    </h1>
  )
}
