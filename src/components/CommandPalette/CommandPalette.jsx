import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X } from "lucide-react";
import { commandGroups, getCommands } from "@/config/commands";
import { profile } from "@/data/profile";
import { useTheme } from "@/hooks/useTheme";
import CommandGroup from "./CommandGroup";

export default function CommandPalette({ dialogRef }) {
  const navigate = useNavigate();
  const { toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [feedback, setFeedback] = useState("");
  const commands = getCommands().filter((c) =>
    `${c.label} ${c.keywords} ${c.group}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const activeId = commands[active]?.id;
  useEffect(() => {
    if (activeId && dialogRef.current?.open)
      document
        .getElementById(`command-${activeId}`)
        ?.scrollIntoView({ block: "nearest" });
  }, [activeId, dialogRef]);

  const execute = async (command) => {
    if (!command) return;
    if (command.id === "copy") {
      try {
        await navigator.clipboard.writeText(profile.email);
        setFeedback("Email copied.");
      } catch {
        setFeedback(`Couldn't copy automatically. Email: ${profile.email}`);
      }
      return;
    }
    dialogRef.current?.close();
    if (command.to) navigate(command.to);
    else if (command.id === "theme") toggleTheme();
    else if (command.id === "download") {
      const link = document.createElement("a");
      link.href = profile.resume;
      link.download = "Dhairya_Dave_Resume.pdf";
      link.click();
    } else if (command.id === "github" || command.id === "linkedin")
      window.open(profile[command.id], "_blank", "noopener,noreferrer");
  };
  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      execute(commands[active]);
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + commands.length) % (commands.length || 1));
    }
  };
  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      onClose={() => {
        setQuery("");
        setActive(0);
        setFeedback("");
      }}
      className="p-0 max-h-[80dvh]"
    >
      <div className="flex items-center gap-2 border-b border-line px-3">
        <Search size={18} className="text-acc shrink-0" aria-hidden="true" />
        <input
          autoFocus
          role="combobox"
          aria-label="Search commands"
          aria-expanded="true"
          aria-controls="command-results"
          aria-autocomplete="list"
          aria-activedescendant={activeId ? `command-${activeId}` : undefined}
          placeholder="Jump to a page, project or action..."
          className="!border-0 min-w-0"
          value={query}
          onKeyDown={onKeyDown}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setFeedback("");
          }}
        />
        <button
          type="button"
          className="p-2"
          aria-label="Close command palette"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} />
        </button>
      </div>
      <ul
        id="command-results"
        role="listbox"
        aria-label="Commands"
        className="max-h-[45dvh] overflow-auto"
      >
        {commandGroups.map((group) => (
          <CommandGroup
            key={group}
            group={group}
            commands={commands.filter((c) => c.group === group)}
            activeId={activeId}
            onSelect={execute}
            onActive={(id) => setActive(commands.findIndex((c) => c.id === id))}
          />
        ))}
      </ul>
      {!commands.length && (
        <div className="p-6 text-center">
          <p>No matching commands.</p>
          <p className="text-sm text-mute">
            Try a page name, project or action.
          </p>
        </div>
      )}
      <p
        role="status"
        className={
          feedback ? "px-3 py-2 text-sm text-acc break-words" : "sr-only"
        }
      >
        {feedback || `${commands.length} commands`}
      </p>
      <div className="flex flex-wrap gap-4 border-t border-line p-3 font-mono text-xs text-mute">
        <span>↑ ↓ Navigate</span>
        <span>↵ Select</span>
        <span>Esc Close</span>
      </div>
    </dialog>
  );
}
