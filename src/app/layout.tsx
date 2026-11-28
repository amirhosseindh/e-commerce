import type { Metadata } from "next";
import "./app.css";
import StoreProvider from "@/components/StoreProvider";
import ScrollToTopButton from "@/components/ScrollToTopButton";

export const metadata: Metadata = {
  title: "SHOP | Everyday Essentials",
  description: "Discover everyday essentials at SHOP.",
  icons: { icon: "/assets/pictures/shop-mark.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh w-full flex-col">
        <StoreProvider>
          <ScrollToTopButton />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
