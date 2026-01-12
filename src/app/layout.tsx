import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";


export const metadata: Metadata = {
  title: "Hannigan's Property Maintenance, LLC | York, ME",
  description:
    "Professional lawn care, fall cleanups, snow removal, and seasonal yard maintenance in York, Maine and nearby coastal communities.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-season="summer">
      <body>
        {/* Sticky header state toggle (small + reliable) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                const onScroll = () => {
                  const header = document.querySelector(".siteHeader");
                  if (!header) return;
                  header.classList.toggle("isStuck", window.scrollY > 6);
                };
                window.addEventListener("scroll", onScroll, { passive: true });
                onScroll();
              })();
            `,
          }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
