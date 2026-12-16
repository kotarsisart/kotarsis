import { projects } from "@/data/projects";

export const projectRoutes = projects.map(
  (project) => project.link,
);

export const indexableRoutes = [
  "",
  ...projectRoutes,
];

export const publicRoutes = new Set([
  ...indexableRoutes,
  "/birthday/view",
]);

export const ogPreviewRoutes = new Set(
  projects
    .filter((project) => project.og)
    .map((project) => `/internal/og/${project.id}`),
);

export function isKnownRoute(pathname: string): boolean {
  if (publicRoutes.has(pathname)) {
    return true;
  }

  if (process.env.NODE_ENV !== "production") {
    return ogPreviewRoutes.has(pathname);
  }

  return false;
}
