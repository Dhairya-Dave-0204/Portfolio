import ExperienceItem from "./ExperienceItem";

export default function ExperienceList({ items, full = false }) {
  return items.map((item) => (
    <ExperienceItem key={item.id} item={item} full={full} />
  ));
}
