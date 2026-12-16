import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./style.css";
import type { Metadata } from "next";
const title =
  "Abdur Rahman Ohi — Software Developer & Computer Vision Researcher";
const description =
  "Software projects, computer vision experiments and technical notes from Abdur Rahman Ohi, an MSc student at BRAC University in Bangladesh.";
export const metadata: Metadata = {
  metadataBase: new URL("https://ohi07.github.io"),
  title,
  description,
  icons: { icon: "/icon.svg" },
  openGraph: {
    title,
    description,
    siteName: "Ohi",
    images: [{ url: "/social.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social.png"],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
