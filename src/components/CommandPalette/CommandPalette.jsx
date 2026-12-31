import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { commandPages } from '@/config/navigation'
import { profile } from '@/data/profile'
import { getVisibleProjects } from '@/data/projects'
import { useTheme } from '@/hooks/useTheme'

const openTab = (url) => () => window.open(url, '_blank', 'noopener')
const downloadResume = () => {
  const link = document.createElement('a')
  link.href = profile.resume
  link.download = ''
  link.click()
}

export default function CommandPalette({ dialogRef }) {
  const navigate = useNavigate()
  const { toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const commands = [
    ...commandPages.map(({ label, to }) => ({ label, run: () => navigate(to) })),
    ...getVisibleProjects().map((p) => ({
      label: `Open ${p.name}`,
      run: () => navigate(`/projects/${p.slug}`),
    })),
    { label: 'Download resume', run: downloadResume },
    { label: 'Copy email', run: () => navigator.clipboard.writeText(profile.email) },
    { label: 'Toggle theme', run: toggleTheme },
    { label: 'Open GitHub', run: openTab(profile.github) },
    { label: 'Open LinkedIn', run: openTab(profile.linkedin) },
  ].filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  const execute = (command) => {
    if (!command) return
    dialogRef.current.close()
    command.run()
  }
  const onKeyDown = (e) => {
    if (e.key === 'Enter') execute(commands[active])
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const step = e.key === 'ArrowDown' ? 1 : -1
      setActive((active + step + commands.length) % (commands.length || 1))
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onClose={() => {
        setQuery('')
        setActive(0)
      }}
    >
      <input
        autoFocus
        aria-label="Search commands"
        placeholder="Search commands, Esc to close"
        value={query}
        onKeyDown={onKeyDown}
        onChange={(e) => {
          setQuery(e.target.value)
          setActive(0)
        }}
      />
      <ul className="max-h-72 overflow-auto">
        {commands.map((command, i) => (
          <li key={command.label}>
            <button
              ref={(el) => i === active && el?.scrollIntoView({ block: 'nearest' })}
              className={`w-full text-left p-3 ${i === active ? 'bg-alt' : ''}`}
              onClick={() => execute(command)}
            >
              {command.label}
            </button>
          </li>
        ))}
      </ul>
    </dialog>
  )
}
