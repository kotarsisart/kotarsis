import { chromium, type Page } from "@playwright/test";

import { OG_CONFIG } from "@/data/seo/ogConfig";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { locales } from "@/data/locales";
import { projects } from "@/app/[locale]/(hub)/components/Hero/Projects/projects";

/* ============================================================
   CONFIGURATION
   ============================================================ */

const BASE_URL =
  process.env.OG_BASE_URL ?? "http://localhost:3000";

const OUTPUT_DIR = path.resolve(
  process.cwd(),
  "public/og/generated",
);

const WIDTH = OG_CONFIG.width;
const HEIGHT = OG_CONFIG.height;

const TIMEOUT = 60_000;

/* ============================================================
   CLI ARGUMENTS
   ============================================================ */

const { values } = parseArgs({
  options: {
    project: {
      type: "string",
    },
    locale: {
      type: "string",
    },
  },
});

const ogProjects = projects.filter(
  (project) => project.og,
);

const selectedProjects = ogProjects.filter(
  (project) =>
    values.project === undefined ||
    project.id === values.project,
);

const selectedLocales = locales.filter(
  (locale) =>
    values.locale === undefined ||
    locale === values.locale,
);

/* ============================================================
   VALIDATION
   ============================================================ */

function validateArguments() {
  if (!selectedProjects.length) {
    throw new Error(
      `Unknown OG project: ${values.project}\n` +
      `Available projects: ${ogProjects
        .map((project) => project.id)
        .join(", ")}`,
    );
  }

  if (!selectedLocales.length) {
    throw new Error(
      `Unknown locale: ${values.locale}\n` +
      `Available locales: ${locales.join(", ")}`,
    );
  }
}

/* ============================================================
   PREVIEW GENERATION
   ============================================================ */

async function generatePreview(
  page: Page,
  projectId: string,
  locale: string,
) {
  const url = new URL(
    `/${locale}/internal/og/${projectId}`,
    BASE_URL,
  );

  const response = await page.goto(url.href, {
    waitUntil: "domcontentloaded",
    timeout: TIMEOUT,
  });

  if (!response?.ok()) {
    throw new Error(
      `Failed to load ${url.href}: ` +
      `${response?.status() ?? "No response"}`,
    );
  }

  const preview = page.locator(
    `[data-og-preview="${projectId}"]`,
  );

  await preview.waitFor({
    state: "visible",
    timeout: TIMEOUT,
  });

  /* === VERIFY LOCALE === */

  const currentLocale = await page
    .locator("html")
    .getAttribute("lang");

  if (currentLocale !== locale) {
    throw new Error(
      `Locale mismatch: expected ${locale}, ` +
      `received ${currentLocale}`,
    );
  }

  /* === HIDE TECHNICAL INTERFACE === */

  await page.addStyleTag({
    content: `
      body * {
        visibility: hidden !important;
      }

      [data-og-preview],
      [data-og-preview] * {
        visibility: visible !important;
      }

      nextjs-portal {
        display: none !important;
      }

      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
      }
    `,
  });

  /* === WAIT FOR IMAGES === */

  await preview.evaluate(async (element) => {
    const images = Array.from(
      element.querySelectorAll("img"),
    );

    await Promise.all(
      images.map(async (image) => {
        await image.decode();

        if (!image.naturalWidth) {
          throw new Error(
            `Image failed to load: ${image.src}`,
          );
        }
      }),
    );
  });

  /* === WAIT FOR FONTS AND LAYOUT === */

  await page.evaluate(async () => {
    await document.fonts.ready;

    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => resolve());
      });
    });
  });

  /* === VERIFY DIMENSIONS === */

  const box = await preview.boundingBox();

  if (
    !box ||
    box.width !== WIDTH ||
    box.height !== HEIGHT
  ) {
    throw new Error(
      `Invalid preview dimensions: ` +
      `${box?.width}×${box?.height}. ` +
      `Expected ${WIDTH}×${HEIGHT}.`,
    );
  }

  /* === SAVE SCREENSHOT === */

  const directory = path.join(
    OUTPUT_DIR,
    projectId,
  );

  await mkdir(directory, {
    recursive: true,
  });

  const screenshot = await preview.screenshot({
    type: OG_CONFIG.format,
    quality: OG_CONFIG.quality,
    animations: "disabled",
    scale: "css",
  });

  await writeFile(
    path.join(
      directory,
      `${locale}.${OG_CONFIG.extension}`,
    ),
    screenshot,
  );

  return screenshot.length;
}

/* ============================================================
   MAIN
   ============================================================ */

async function main() {
  validateArguments();

  const startedAt = performance.now();

  const total =
    selectedProjects.length * selectedLocales.length;

  let current = 0;
  let generated = 0;
  let totalBytes = 0;

  const failures: string[] = [];

  console.log("\n========================================");
  console.log("  kotarsis — OG Preview Generator");
  console.log("========================================");
  console.log(`Projects: ${selectedProjects.length}`);
  console.log(`Locales:  ${selectedLocales.length}`);
  console.log(`Total:    ${total}`);
  console.log(`Size:     ${WIDTH}×${HEIGHT}`);
  console.log(`Server:   ${BASE_URL}`);
  console.log("========================================\n");

  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const context = await browser.newContext({
      viewport: {
        width: 1440,
        height: 900,
      },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
      colorScheme: "light",
    });

    const page = await context.newPage();

    page.setDefaultTimeout(TIMEOUT);

    for (const project of selectedProjects) {
      console.log(`\n📁 ${project.title}\n`);

      for (const locale of selectedLocales) {
        current++;

        const taskStart = performance.now();

        try {
          const bytes = await generatePreview(
            page,
            project.id,
            locale,
          );

          const duration = (
            (performance.now() - taskStart) / 1000
          ).toFixed(2);

          const size = (
            bytes / 1024
          ).toFixed(1);

          generated++;
          totalBytes += bytes;

          console.log(
            `  ✓ [${current}/${total}] ` +
            `${locale}.${OG_CONFIG.extension} — ${size} KB — ${duration}s`,
          );
        } catch (error) {
          const message =
            error instanceof Error
              ? error.message
              : String(error);

          failures.push(
            `${project.id}/${locale}: ${message}`,
          );

          console.error(
            `  ✗ [${current}/${total}] ` +
            `${locale}.${OG_CONFIG.extension} — ${message}`,
          );
        }
      }
    }
  } finally {
    await browser.close();
  }

  /* === SUMMARY === */

  const elapsed = (
    (performance.now() - startedAt) / 1000
  ).toFixed(2);

  const totalSize = (
    totalBytes / 1024 / 1024
  ).toFixed(2);

  console.log("\n========================================");
  console.log(`Generated: ${generated}/${total}`);
  console.log(`Failed:    ${failures.length}`);
  console.log(`Size:      ${totalSize} MB`);
  console.log(`Time:      ${elapsed}s`);
  console.log("========================================\n");

  if (failures.length) {
    console.error("Failed previews:\n");

    for (const failure of failures) {
      console.error(`  ✗ ${failure}`);
    }

    process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
