import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./style.css";
import type { Metadata } from "next";
const title = "Abdur Rahman Ohi | CSE Graduate and MSc Student";
const description =
  "BRAC University graduate and MSc student seeking internships, trainee positions and entry level roles in software development and technical support. Explore my projects and coursework.";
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
