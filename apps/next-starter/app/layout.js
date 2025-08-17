import "./globals.css";
import { Header, Footer, Page } from "@starter/ui";
import { AuthProvider } from "@starter/auth";
import siteConfig from "../site.config.js";  // <-- include .js and same name

export const metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  metadataBase: new URL(`https://${siteConfig.domain}`)
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          "--brand": siteConfig.theme.brand,
          "--text": siteConfig.theme.text,
          "--bg": siteConfig.theme.bg
        }}
      >
        <AuthProvider>
          <Header title={siteConfig.name} />
          <Page>{children}</Page>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
