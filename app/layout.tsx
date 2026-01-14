import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Navneeth Kumar | Full Stack Developer",
  description: "Portfolio of Navneeth Kumar - Full Stack Developer specializing in React, Java, Python and modern web technologies",
  keywords: ["Full Stack Developer", "React", "Java", "Python", "Web Developer", "Portfolio"],
  authors: [{ name: "Navneeth Kumar" }],
  openGraph: {
    title: "Navneeth Kumar | Full Stack Developer",
    description: "Portfolio showcasing modern web applications and interactive experiences",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
