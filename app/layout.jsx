import { Lato } from "next/font/google";
import "./globals.css";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;

import { ReduxProvider } from "@/lib/redux/ReduxProvider";
import GlobalLayout from "./components/Layout/GlobalLayout";
import CartDrawer from "./components/Common/CartDrawer";
import MegaMenu from "./components/Common/Sidebar/MegaMenu";
import { getCategories } from "@/lib/fetchApis";
import { formatCategories } from "@/helper/megamenuFormat";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  display: "swap",
});

export const metadata = {
  title: {
    template: '%s | Master Lather',
    default: 'Master Lather | Premium Handcrafted Leather Goods',
  },
  description: "Discover the finest handcrafted leather bags, wallets, shoes, and accessories. Premium quality craftsmanship for timeless elegance.",
  keywords: ["leather bags", "genuine leather", "handcrafted leather", "leather accessories", "master lather", "premium leather", "leather shoes", "leather wallets"],
  metadataBase: new URL('https://masterlather.com'), // Replace with actual domain
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://masterlather.com',
    siteName: 'Master Lather',
    title: 'Master Lather | Premium Leather Goods',
    description: 'Timeless handcrafted leather goods of exceptional quality.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Master Lather Collection',
      },
    ],
  },
};

export default async function RootLayout({ children }) {
  const productCategories = await getCategories("product_categories") || [];
  const formattedCategories = formatCategories(productCategories || []);

  return (
    <html lang="en" className={`${lato.variable}`}>
      <body className="antialiased text-gray-900 bg-[var(--ml-bg)]" style={{ fontFamily: 'var(--font-lato), sans-serif' }}>
        <ReduxProvider>
          <GlobalLayout>
            <CartDrawer />
            <main>
              {children}
              <div className="lg:hidden">
                <MegaMenu formattedCategories={formattedCategories} />
              </div>
            </main>
          </GlobalLayout>
        </ReduxProvider>
      </body>
    </html>
  );
}
