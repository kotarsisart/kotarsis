/**
 * projects
 *
 * Configuration for projects.
 * Each entry defines routing, i18n keys and visual identity (font + colors).
 */
export const projects = [
  {
    id: "oraculux",
    title: "Oraculux",
    descriptionKey: "projects.oraculux.description",
    link: "/oraculux",
    image: "/previews/oraculux-bg.jpg",

    og: {
      image: "/og/backgrounds/oraculux-og.jpg",
    },

    preview: {
      subtitleKey: "projects.oraculux.preview.subtitle",
    },

    font: "oraculux-font",

    colors: {
      bg1: "var(--proj-oraculux-bg-1)",
      bg2: "var(--proj-oraculux-bg-2)",
      textMain: "var(--proj-oraculux-text-main)",
      textSecondary: "var(--proj-oraculux-text-secondary)"
    }
  },

  {
    id: "concentrator",
    title: "Concentrator™",
    descriptionKey: "projects.concentrator.description",
    link: "/concentrator",
    image: "/previews/concentrator-bg.jpg",

    og: {
      image: "/og/backgrounds/concentrator-og.jpg",
    },

    preview: {
      subtitleKey: "projects.concentrator.preview.subtitle",
    },

    font: "concentrator-font",

    colors: {
      bg1: "var(--proj-conc-bg-1)",
      bg2: "var(--proj-conc-bg-2)",
      textMain: "var(--proj-conc-text-main)",
      textSecondary: "var(--proj-conc-text-secondary)"
    }
  },

  {
    id: "minimalism",
    title: "Minimalism",
    descriptionKey: "projects.minimalism.description",
    link: "/minimalism",

    og: {},

    preview: {
      titleKey: "projects.minimalism.preview.title",
    },

    font: "minimalism-font",

    colors: {
      bg1: "var(--proj-min-bg)",
      textMain: "var(--proj-min-text)",
      textSecondary: "var(--proj-min-text)"
    }
  },

  {
    id: "redacted",
    title: "Redacted",
    descriptionKey: "projects.redacted.description",
    link: "/redacted",
    image: "/previews/redacted.jpg",

    font: "redacted-font",

    colors: {
      bg1: "var(--proj-redc-bg-1)",
      bg2: "var(--proj-redc-bg-2)",
      textMain: "var(--proj-redc-text-main)",
      textSecondary: "var(--proj-redc-text-secondary)"
    }
  },

  {
    id: "redheart",
    title: "Redheart",
    descriptionKey: "projects.redheart.description",
    link: "/redheart",
    image: "/previews/redheart-bg.jpg",

    og: {
      image: "/og/backgrounds/redheart-og.jpg",
    },

    preview: {
      titleKey: "projects.redheart.preview.title",
      subtitleKey: "projects.redheart.preview.subtitle",
    },

    font: "redheart-font",

    colors: {
      bg1: "var(--proj-heart-bg)",
      textMain: "var(--proj-heart-text)",
      textSecondary: "var(--proj-heart-text)"
    }
  },

  {
    id: "birthday",
    title: "Birthday Capsule",
    descriptionKey: "projects.birthday.description",
    link: "/birthday",
    image: "/previews/birthday-bg.jpg",

    og: {
      image: "/og/backgrounds/birthday-og.jpg",
    },

    preview: {
      titleKey: "projects.birthday.preview.title",
    },

    font: "birthday-font",

    colors: {
      bg1: "var(--proj-birth-bg-1)",
      bg2: "var(--proj-birth-bg-2)",
      textMain: "var(--proj-birth-text)",
      textSecondary: "var(--proj-birth-text)"
    }
  },

  {
    id: "censored",
    title: "CENSORED",
    descriptionKey: "projects.censored.description",
    link: "/censored",
    image: "/previews/censored-bg.jpg",

    og: {
      image: "/og/backgrounds/censored-og.jpg",
    },

    font: "censor-font",

    colors: {
      bg1: "var(--proj-censor-bg-1)",
      bg2: "var(--proj-censor-bg-2)",
      textMain: "var(--proj-censor-text)",
      textSecondary: "var(--proj-censor-text)"
    }
  },

  {
    id: "opinion",
    title: "◽PINI◽N",
    descriptionKey: "projects.opinion.description",
    link: "/opinion",
    image: "/previews/opinion.jpg",

    font: "opin-font",

    colors: {
      bg1: "var(--proj-opin-bg-1)",
      bg2: "var(--proj-opin-bg-2)",
      textMain: "var(--proj-opin-text)",
      textSecondary: "var(--proj-opin-text)"
    }
  },
];
