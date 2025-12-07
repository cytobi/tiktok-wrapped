// import Script from "next/script";
import "./globals.css";
import { Inter } from "next/font/google";
// import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Wrapped for TikTok",
  description: "Get insights into your time on TikTok 🚀",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.png" />
      </head>

      <body className={`${inter.className} w-screen min-h-screen`}>
        {children}

        {/* TODO: Add your Google Analytics ID here */}
        {/* <GoogleAnalytics gaId="G-YOUR-GA-ID" /> */}
      </body>
    </html>
  );
}
