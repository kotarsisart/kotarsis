# 🌀 kotarsis

A multilingual collection of interactive digital worlds and experimental web experiences, built with Next.js.

🌐 **Live:** https://kotarsis.com

---

## About

**kotarsis** is a hub of independent digital worlds.

Each project explores a different idea, atmosphere, or emotional experience while sharing a common technical foundation and design philosophy.

Rather than focusing solely on utility, these projects explore interaction, perception, storytelling, and immersion.

At its core, kotarsis is about independent creation — building experiences that encourage people to think, feel, and see things differently.

---

## Worlds

### 🔮 Oraculux
An exploration of digital mysticism, fate, and symbolic interaction.

### ⚡ Concentrator™
A satirical product landing page built around a fictional concentration-enhancing device.

### 🌿 Minimalism
An interactive exploration of simplicity, silence, and intentional living.

### ❤️ Redheart
An emotional manifesto exploring a thousand reasons to love redheads.

### 🕳️ Redacted
A psychological journey through loss, denial, and acceptance.

### 🎂 Birthday Capsule
A personalized birthday experience, preserving a special message until the right moment.

### 🚫 CENSORED
A satirical anti-corporate experience exploring control, algorithms, and authority.

### 🎲 Opinion
An interactive experiment about perception, influence, and independent thinking. A question of whether our opinions are truly our own.

---

## Features

- **32 supported locales**
- Multilingual experiences with shared internationalization infrastructure
- Script-aware typography across 9 writing-system configurations
- Right-to-left (RTL) support for Arabic and Persian
- Locale-aware interface layouts and directional elements
- Centralized font management and script-specific font fallbacks
- Support for Simplified and Traditional Chinese
- Server-side rendering (Next.js)
- Dynamic SEO metadata
- Open Graph support
- XML sitemap generation
- Reusable UI architecture
- Responsive design
- Interactive storytelling and experimental interfaces

---

## Internationalization

kotarsis currently supports **32 locales**, organized into three language groups.

### Slavic Languages

**East Slavic**
- Ukrainian (`uk`)
- Belarusian (`be`)
- Russian (`ru`)

**West Slavic**
- Czech (`cs`)
- Polish (`pl`)
- Slovak (`sk`)

**South Slavic**
- Croatian (`hr`)
- Slovenian (`sl`)
- Serbian — Latin script (`sr`)
- Bulgarian (`bg`)
- Macedonian (`mk`)

### European Languages

**Germanic**
- German (`de`)
- English (`en`)
- Dutch (`nl`)
- Norwegian Bokmål (`nb`)
- Swedish (`sv`)

**Romance**
- Spanish (`es`)
- French (`fr`)
- Italian (`it`)
- Brazilian Portuguese (`pt-BR`)
- Romanian (`ro`)

### Asian Languages

**East Asian**
- Korean (`ko`)
- Japanese (`ja`)
- Simplified Chinese (`zh`)
- Traditional Chinese (`zh-TW`)

**Southeast Asian**
- Filipino (`tl`)
- Vietnamese (`vi`)

**South Asian**
- Hindi (`hi`)
- Bengali (`bn`)

**Middle East**
- Arabic (`ar`)
- Persian (`fa`)

### Writing Systems

The internationalization architecture supports the following writing-system configurations:

- Latin
- Cyrillic
- Japanese
- Hangul
- Simplified Chinese
- Traditional Chinese
- Devanagari
- Bengali
- Arabic

Each project maintains its own typographic identity while sharing centralized script detection, font management, and text direction infrastructure.

### Right-to-Left Support

Arabic and Persian are supported through a shared RTL architecture, including:

- Automatic document direction based on the active locale
- Direction-aware layouts and interface alignment
- Adapted navigation and directional elements
- Script-specific typography
- Project-specific RTL adjustments

The localization system is designed to accommodate additional languages and writing systems without requiring fundamental architectural changes.

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **UI:** React
- **Language:** TypeScript
- **Styling:** SCSS, Tailwind CSS
- **Rendering:** SSR
- **Internationalization:** Custom i18n architecture
- **Deployment:** Vercel
- **Version Control:** Git & GitHub

---

## Philosophy

People rarely remember interfaces.

They remember how something made them feel.

**kotarsis** is an attempt to build experiences that leave a lasting impression rather than simply providing functionality.

Every project is part of a larger creative continuum — from the first idea to the final interaction.

Not a company, but a pattern of creation.

---

## Development

Clone the repository, install dependencies, and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## License

© 2026 kotarsis. All rights reserved.
