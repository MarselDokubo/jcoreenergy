import type { Metadata } from "next";
import "./globals.css";
import { PublicChrome } from "@/components/public-chrome";
export const metadata: Metadata = { title: { default: "JCORE | Transformer & Energy Services", template: "%s | JCORE" }, description: "Professional transformer repair, inspection, maintenance and technical training.", metadataBase: new URL("https://www.jcoretransformers.com"), openGraph: {title:"JCORE | Transformer & Energy Services",description:"Professional transformer repair, inspection, maintenance and technical training.",url:"/",siteName:"JCORE",type:"website",images:[{url:"/social-preview",width:1200,height:630,alt:"JCORE transformer services and technical training"}]},twitter:{card:"summary_large_image",images:["/social-preview"]} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><PublicChrome>{children}</PublicChrome></body></html> }
