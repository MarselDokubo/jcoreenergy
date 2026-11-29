import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
export const runtime = "nodejs";
export async function GET(){
 const photo = "data:image/webp;base64,"+(await readFile(path.join(process.cwd(),"public/images/field-10.webp"))).toString("base64");
 const logo = "data:image/png;base64,"+(await readFile(path.join(process.cwd(),"public/images/jcore-logo-transparent.png"))).toString("base64");
 return new ImageResponse(<div style={{display:"flex",width:"100%",height:"100%",background:"#071e43",color:"white",fontFamily:"sans-serif"}}><div style={{display:"flex",flexDirection:"column",width:650,padding:54,justifyContent:"space-between"}}><div style={{display:"flex",alignItems:"center",gap:20}}><div style={{display:"flex",background:"white",borderRadius:8,padding:8}}><img src={logo} width={86} height={86} style={{objectFit:"contain"}}/></div><div style={{display:"flex",flexDirection:"column"}}><span style={{fontSize:42,fontWeight:700}}>JCORE</span><span style={{fontSize:17}}>TRANSFORMERS & ENERGY SERVICES</span></div></div><div style={{display:"flex",flexDirection:"column",gap:18}}><div style={{width:68,height:6,background:"#e47816"}}/><div style={{fontSize:54,fontWeight:700,lineHeight:1.1}}>Powering progress. Engineering trust.</div><div style={{fontSize:25,color:"#c9ddf4"}}>Transformer repair · Inspection · Technical training</div></div><div style={{fontSize:23,color:"#fff"}}>jcoretransformers.com</div></div><img src={photo} width={550} height={630} style={{objectFit:"cover"}}/></div>,{width:1200,height:630});
}