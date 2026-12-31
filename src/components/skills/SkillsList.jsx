export default function SkillsList({ skills }) {
  return (
    <dl>
      {Object.entries(skills).map(([group, list]) => (
        <div key={group} className="border-b border-line py-4">
          <dt className="font-display text-xl font-bold">{group}</dt>
          <dd className="text-mute">{list}</dd>
        </div>
      ))}
    </dl>
  )
}
