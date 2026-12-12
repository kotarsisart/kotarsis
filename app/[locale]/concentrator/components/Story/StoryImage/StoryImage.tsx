import Image from "next/image";
import "@fontsource-variable/nunito";

import "./_story-image.scss";
import storyImage from "./story.jpg";

import { useI18n } from "@/data/I18nProvider";

export default function StoryImage() {
  const { t } = useI18n();

  return (
    <div className="story-image">
      <Image
        src={storyImage}
        className="story-image__background"
        alt={t("story.image.alt")}
        sizes="(min-width: 1280px) 500px, (min-width: 1024px) 420px, 100vw"
      />

      <span className="story-image__origin">
        {t("story.image.origin")}
      </span>

      <span
        className="story-image__brand"
        dir="ltr"
      >
        Concentrator™
      </span>

      <span className="story-image__field">
        {t("story.image.field")}
      </span>

      <span className="story-image__laboratory">
        {t("story.image.laboratory")}
      </span>

      <span className="story-image__scientist story-image__scientist--left">
        {t("story.image.scientistLeft")}
      </span>

      <span className="story-image__scientist story-image__scientist--right">
        {t("story.image.scientistRight")}
      </span>
    </div>
  );
}
