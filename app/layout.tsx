import "./globals.css"
import { Toaster } from "sonner"
import type { Metadata } from "next";

export const metadata:Metadata = {
     metadataBase:new URL(
      process.env.NEXTAUTH_URL!
     ),
     title:{
       default:"Lumina Jewls | Fine Jewelry in Kenya" , 
       template:"%s | Lumina Jewels"
     },
     description:"Discover beautiful jewelry at Lumina Jewels. Explore rings, necklaces, bracelets and gemstone jewelry.",

      applicationName: "Lumina Jewels",

      openGraph: {
        type: "website",
        siteName: "Lumina Jewels",
        locale: "en_KE",
        title: "Lumina Jewels | Fine Jewelry in Kenya",
        description:
          "Discover beautiful jewelry at Lumina Jewels.",
        images: ["/og-image.jpg"],
      },
      twitter: {
        card: "summary_large_image",
        title: "Lumina Jewels",
        description: "Discover beautiful jewelry.",
        images: ["/og-image.jpg"],
      },

      robots: {
        index: true,
        follow: true,
      },
     verification: {
       google: "rY0GA8leOGEDrKaFoaoiX96D7EVpWQmWaRWsL4-rk9s",
     },
   };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">
         <Toaster
        position="top-right"
        richColors
        closeButton
        duration={3000}
      />
        {children}
      </body>
    </html>
  )
}