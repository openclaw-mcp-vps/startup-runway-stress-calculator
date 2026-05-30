import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Runway Stress Calculator",
  description: "Calculate startup stress levels from runway data. Predict burnout risk for founders and teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6797d741-80e2-40b3-ba2a-f008bc2fdf80"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
