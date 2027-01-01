const labels = { context: 'Context', decision: 'Decision', rationale: 'Rationale', problem: 'Problem', solution: 'Solution' }
export default function EngineeringNotes({ notes }) {
  return <div className="space-y-5">{notes.map(note => <article key={note.title} className="border-l-2 border-acc pl-4 space-y-3">
    <h3 className="text-xl">{note.title}</h3>
    {Object.entries(labels).map(([key, label]) => note[key] && <p key={key}><strong>{label}: </strong>{note[key]}</p>)}
  </article>)}</div>
}
