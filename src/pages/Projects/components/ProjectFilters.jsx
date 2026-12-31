export default function ProjectFilters({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-5">
      {options.map((option) => (
        <button
          key={option}
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className="py-2 aria-pressed:text-acc aria-pressed:underline"
        >
          {option}
        </button>
      ))}
    </div>
  )
}
