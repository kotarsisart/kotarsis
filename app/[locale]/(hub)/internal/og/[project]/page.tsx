import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProjectPreview from "@/app/[locale]/(hub)/components/Hero/Projects/ProjectPreview";
import { projects } from "@/app/[locale]/(hub)/components/Hero/Projects/projects";

import OGPreviewControls from "./OGPreviewControls";
import OGProjectSwitcher from "./OGProjectSwitcher";

import "./_og-preview.scss";

export const metadata: Metadata = {
  title: "OG Preview",
  robots: {
    index: false,
    follow: false,
  },
};

interface OGPreviewPageProps {
  params: Promise<{
    locale: string;
    project: string;
  }>;
}

/**
 * OGPreviewPage
 *
 * Internal rendering page for localized Open Graph previews.
 * Used by Playwright to generate static 1200×630 images.
 */
export default async function OGPreviewPage({
  params,
}: OGPreviewPageProps) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const {
    locale,
    project: projectId,
  } = await params;

  const project = projects.find(
    (item) => item.id === projectId,
  );

  if (!project?.og) {
    notFound();
  }

  return (
    <>
      <OGPreviewControls />

      <OGProjectSwitcher
        locale={locale}
        currentProject={projectId}
      />

      <main className="og-preview">
        <ProjectPreview
          id={project.id}
          image={project.og.image}
          title={project.title}
          preview={project.preview}
          variant="og"
          priority
        />
      </main>
    </>
  );
}
