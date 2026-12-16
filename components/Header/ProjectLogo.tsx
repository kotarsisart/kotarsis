import Link from "next/link";
import LogoSwitcher from "@/elements/LogoSwitcher/LogoSwitcher";
import KotarsisLogo from "@/icons/KotarsisLogo";

interface ProjectLogoProps {
  icon: React.ReactNode;
  name: string;
}

import { useI18n } from "@/data/I18nProvider";

export default function ProjectLogo({
  icon,
  name,
}: ProjectLogoProps) {
  const { locale } = useI18n();

  return (
    <Link
      href={`/${locale}`}
      onClick={(event) => {
        event.preventDefault();
        window.location.assign(`/${locale}`);
      }}
      aria-label="Go to kotarsis homepage"
      className="header-logo__link"
    >
      <LogoSwitcher
        className="header-logo"
        versions={[
          { icon, text: name },
          { icon: <KotarsisLogo />, text: "kotarsis"}
        ]}
      />
    </Link>
  );
};
