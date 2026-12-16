export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" data-script="latin">
      <body>{children}</body>
    </html>
  );
}
