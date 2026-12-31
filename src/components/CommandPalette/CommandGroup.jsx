import { ArrowUpRight } from "lucide-react";
export default function CommandGroup({
  group,
  commands,
  activeId,
  onSelect,
  onActive,
}) {
  if (!commands.length) return null;
  return (
    <li role="presentation">
      <p
        id={`command-group-${group.replaceAll(" ", "-")}`}
        className="px-3 pt-3 pb-1 font-mono text-xs uppercase text-mute"
      >
        {group}
      </p>
      <ul
        role="group"
        aria-labelledby={`command-group-${group.replaceAll(" ", "-")}`}
      >
        {commands.map((command) => {
          const Icon = command.icon;
          const active = command.id === activeId;
          return (
            <li
              key={command.id}
              id={`command-${command.id}`}
              role="option"
              aria-selected={active}
              className={`flex items-center gap-3 p-3 cursor-pointer ${active ? "bg-alt" : ""}`}
              onMouseMove={() => onActive(command.id)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelect(command)}
            >
              <Icon
                size={17}
                className="text-acc shrink-0"
                aria-hidden="true"
              />
              <span className="flex-1">{command.label}</span>
              <ArrowUpRight
                size={14}
                className="text-mute"
                aria-hidden="true"
              />
            </li>
          );
        })}
      </ul>
    </li>
  );
}
