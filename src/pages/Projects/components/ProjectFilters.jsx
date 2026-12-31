export default function ProjectFilters({ options, counts, value, onChange }) {
  return (
    <div
      className="flex flex-wrap gap-x-5 gap-y-2"
      role="group"
      aria-label="Filter projects"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className="py-2 aria-pressed:text-acc aria-pressed:underline"
        >
          {option} ({counts[option]})
        </button>
      ))}
    </div>
  );
}
