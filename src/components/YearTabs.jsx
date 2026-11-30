export default function YearTabs({ years, value, onChange }) {
  return (
    <div role="tablist" className="inline-flex p-1 mb-6 rounded-full bg-black/[0.06]">
      {years.map((y) => (
        <button
          key={y}
          role="tab"
          aria-selected={y === value}
          onClick={() => onChange(y)}
          className={`cursor-pointer min-w-24 px-6 py-2.5 rounded-full text-[17px] font-semibold transition-all ${
            y === value
              ? 'bg-white text-ink shadow-[0_1px_3px_rgb(0_0_0/0.12),0_1px_1px_rgb(0_0_0/0.04)]'
              : 'text-ink/55 hover:text-ink'
          }`}
        >
          {y}
        </button>
      ))}
    </div>
  )
}
