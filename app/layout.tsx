import "./globals.css";
import "./portfolio.css";
import "@designcodeio/threeui/style.css";
import "./kage.css";

export const metadata = {
  title: "Dhairya Mittal — Software & AI Portfolio",
  description: "Dhairya Mittal is a computer science undergraduate building backend systems, cloud applications, and useful AI products.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
