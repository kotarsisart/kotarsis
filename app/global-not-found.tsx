import NotFound from "@/app/[locale]/(hub)/components/NotFound/NotFound";

import "@/styles/fonts";
import "@/app/globals.css";

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      dir="ltr"
      data-script="latin"
    >
      <body>
        <NotFound locale="en" />
      </body>
    </html>
  );
}