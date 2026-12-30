import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={title:"Sandmos | Solar & Electronics",description:"Explore solar equipment and quality electronics from Sandmos World Global Limited."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
