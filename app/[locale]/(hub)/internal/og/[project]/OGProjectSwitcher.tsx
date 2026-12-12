import Link from "next/link";

import { projects } from "@/app/[locale]/(hub)/components/Hero/Projects/projects";

interface OGProjectSwitcherProps {
  locale: string;
  currentProject: string;
}

const ogProjects = projects.filter(
  (project) => project.og,
);

/**
 * OGProjectSwitcher
 *
 * Navigation between projects supporting
 * localized Open Graph previews.
 */
export default function OGProjectSwitcher({
  locale,
  currentProject,
}: OGProjectSwitcherProps) {
  return (
    <nav
      className="og-project-switcher"
      aria-label="OG preview projects"
    >
      {ogProjects.map((project) => (
        <Link
          key={project.id}
          href={`/${locale}/internal/og/${project.id}`}
          className="og-project-switcher__link"
          aria-current={
            currentProject === project.id
              ? "page"
              : undefined
          }
          prefetch={false}
        >
          {project.title}
        </Link>
      ))}
    </nav>
  );
}
