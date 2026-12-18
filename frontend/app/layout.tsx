import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "./header";
import "./globals.css";
import { Provider } from "./query-provider";

export const metadata: Metadata = {
  title: { default: "Bazap | Good finds for every day", template: "%s | Bazap" },
  description: "Shop everyday finds in electronics, home, fashion and outdoors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <Provider>{children}</Provider>
        <footer className="site-footer">
          <div className="container footer-inner">
            <Link href="/" className="wordmark" aria-label="Bazap home">
              bazap<span>.</span>
            </Link>
            <Link href="/#products" className="text-link">
              Shop all products
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
