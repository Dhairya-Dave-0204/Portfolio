import SkillGroup from "./SkillGroup";

export default function SkillsList({ skills }) {
  return (
    <div>
      {skills.map((group) => (
        <SkillGroup key={group.id} group={group} />
      ))}
    </div>
  );
}
