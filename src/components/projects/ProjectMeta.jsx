export default function ProjectMeta({ project, variant = "catalog" }) {
  const { categories, category, type, status } = project;
  const meta = [categories?.join(" + ") || category, type, status]
    .filter(Boolean)
    .join(" / ");
  return (
    <p className="font-mono text-xs text-mute">
      {meta}
      {variant === "catalog" && project.featured ? " / Selected work" : ""}
    </p>
  );
}
