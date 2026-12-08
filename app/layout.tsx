import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={openGraph:{title:'Dr Naresh Advance Dental Care',description:'Dental care in Mahalakshmi Layout, Bengaluru. Explore treatments, opening hours and clinic contact details.',type:'website'},title:{default:'Dr Naresh Advance Dental Care | Mahalakshmi Layout, Bengaluru',template:'%s | Dr Naresh Advance Dental Care'},description:'Dr Naresh Advance Dental Care in Mahalakshmi Layout, Bengaluru. Explore treatments mentioned by patients, find opening hours and contact the clinic.',icons:{icon:'/favicon.svg'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
