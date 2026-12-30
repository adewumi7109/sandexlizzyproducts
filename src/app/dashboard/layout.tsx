import type {Metadata} from "next";
export const metadata:Metadata={title:"Product dashboard | Sandmos"};
export default function DashboardLayout({children}:Readonly<{children:React.ReactNode}>){return <>{children}</>}
