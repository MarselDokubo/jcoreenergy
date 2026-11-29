import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
export const metadata = { title: "Staff sign in", robots:{index:false,follow:false} };
export default function Login() {
 return <section className="staff-login"><div className="staff-login-brand"><Link href="/"><img src="/images/jcore-logo-transparent.svg" alt="JCORE" width="76" height="76"/></Link><span>JCORE / OPERATIONS PORTAL</span><h1>Welcome back.</h1><p>Secure access for authorised JCORE staff.</p></div><SignIn routing="hash" forceRedirectUrl="/admin" appearance={{variables:{colorPrimary:"#144b87",colorText:"#071e43",borderRadius:"8px"},elements:{rootBox:{width:"100%",maxWidth:"420px"},cardBox:{width:"100%",maxWidth:"420px"},formFieldInput:{width:"100%",minHeight:"44px"},formButtonPrimary:{minHeight:"44px"},socialButtonsBlockButton:{minHeight:"44px"}}}}/><Link className="staff-return" href="/">← Back to website</Link></section>;
}