import {
  Home,
  User,
  Briefcase,
  Folder,
  Code,
  FileText,
  Mail,
  Download,
  Copy,
  SunMoon,
  Github,
  Linkedin,
} from "lucide-react";
import { commandPages } from "./navigation";
import { getVisibleProjects } from "@/data/projects";

const pageIcons = {
  "/": Home,
  "/about": User,
  "/experience": Briefcase,
  "/projects": Folder,
  "/skills": Code,
  "/resume": FileText,
  "/contact": Mail,
};
export const commandGroups = ["Navigation", "Projects", "Quick actions"];
export function getCommands() {
  return [
    ...commandPages.map(({ label, to }) => ({
      id: to,
      group: "Navigation",
      label: to === "/projects" ? "Projects" : label,
      keywords: `${label} ${to}`,
      icon: pageIcons[to],
      to,
    })),
    ...getVisibleProjects().map((p) => ({
      id: p.slug,
      group: "Projects",
      label: p.name,
      keywords: `${p.category} ${p.technologies.join(" ")}`,
      icon: Folder,
      to: `/projects/${p.slug}`,
    })),
    {
      id: "download",
      group: "Quick actions",
      label: "Download resume",
      keywords: "cv pdf",
      icon: Download,
    },
    {
      id: "copy",
      group: "Quick actions",
      label: "Copy email",
      keywords: "contact clipboard",
      icon: Copy,
    },
    {
      id: "theme",
      group: "Quick actions",
      label: "Toggle theme",
      keywords: "dark light mode",
      icon: SunMoon,
    },
    {
      id: "github",
      group: "Quick actions",
      label: "Open GitHub",
      keywords: "source repository",
      icon: Github,
    },
    {
      id: "linkedin",
      group: "Quick actions",
      label: "Open LinkedIn",
      keywords: "social professional",
      icon: Linkedin,
    },
  ].sort(
    (a, b) => commandGroups.indexOf(a.group) - commandGroups.indexOf(b.group),
  );
}
