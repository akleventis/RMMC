export default function YearTabs({ years, value, onChange }) {
  return (
    <div className="flex gap-2 mb-6">
      {years.map((y) => (
        <button
          key={y}
          onClick={() => onChange(y)}
          className={`cursor-pointer font-sans text-sm px-5 py-2 rounded-full border transition-colors ${
            y === value ? 'bg-green text-white border-green' : 'bg-card text-green border-green/30 hover:border-green'
          }`}
        >
          {y}
        </button>
      ))}
    </div>
  )
}
