import "@fontsource-variable/fraunces";
import "@fontsource-variable/figtree";
import "./globals.css";
import Tracking from "@/components/Tracking";

export const metadata = {
  title: "Roja Incorp Realty",
  description: "Villas designed around light, garden and water. Book a site visit with Roja Incorp Realty.",
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ac221e" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
        <Tracking />
      </body>
    </html>
  );
}