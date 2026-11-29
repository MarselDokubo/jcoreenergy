"use client";
import {usePathname} from "next/navigation";
import {Header,Footer} from "@/components/site";
export function PublicChrome({children}:{children:React.ReactNode}){
 const path=usePathname();
 if(path==="/admin"||path.startsWith("/admin/")) return <main>{children}</main>;
 return <><Header/><main>{children}</main><Footer/></>;
}