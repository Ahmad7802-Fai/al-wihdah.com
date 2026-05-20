import "./globals.css";

export const metadata = {
  title: "Al Wihdah",
  description: "International Recruitment Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}