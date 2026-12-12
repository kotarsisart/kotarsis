"use client";

import Image from "next/image";
import { useI18n } from "@/data/I18nProvider";
import CensoredPreview from "./CensoredPreview/CensoredPreview";
import "./_project-preview.scss";

export interface ProjectPreviewContent {
  titleKey?: string;
  subtitleKey?: string;
}

interface ProjectPreviewProps {
  id: string;
  image?: string;
  title: string;
  priority?: boolean;
  preview?: ProjectPreviewContent;
  variant?: "hub" | "og";
}

/**
 * ProjectPreview
 *
 * Displays a localized project preview for the hub
 * or Open Graph image generation.
 */
export default function ProjectPreview({
  id,
  image,
  title,
  priority = false,
  preview,
  variant = "hub",
}: ProjectPreviewProps) {
  const { t } = useI18n();

  return (
    <div
      className={`project-preview project-preview--${id}`}
      data-variant={variant}
      data-og-preview={variant === "og" ? id : undefined}
    >
      {image && (
        <Image
          src={image}
          className="project-preview__image"
          alt={preview?.titleKey ? "" : title}
          fill
          sizes={
            variant === "og"
              ? "1200px"
              : `(min-width: 1024px) 420px,
                 (min-width: 390px) 355px,
                 (min-width: 360px) 340px,
                 300px`
          }
          unoptimized={variant === "og"}
          priority={priority}
        />
      )}

      {id === "censored" ? (
        <CensoredPreview />
      ) : (
        preview && (
          <div className="project-preview__content">
            {preview.titleKey && (
              <span className="project-preview__title">
                {t(preview.titleKey)}
              </span>
            )}

            {preview.subtitleKey && (
              <span className="project-preview__subtitle">
                {t(preview.subtitleKey)}
              </span>
            )}
          </div>
        )
      )}
    </div>
  );
}
