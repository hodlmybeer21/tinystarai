import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TinyStarAI — Sample storyboard",
  description: "Explore a fictional three-scene storyboard. No uploads or video generation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="story">
          <div className="brand"><span aria-hidden="true">✦ </span>TinyStarAI</div>
          {children}
          <p className="note">Demo only. No names, photos or email addresses needed. Uploads are off and no video is generated.</p>
        </main>
      </body>
    </html>
  );
}
