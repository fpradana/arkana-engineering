import "@fontsource/space-grotesk/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import Shell from "../components/Shell";
export const metadata={title:"ARKANA Engineering",description:"A fictional multidisciplinary engineering consultancy concept exploring infrastructure, industrial systems and responsible design.",robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
