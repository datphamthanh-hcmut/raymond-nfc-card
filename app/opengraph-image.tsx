import { ImageResponse } from "next/og";
export const alt = "Raymond Pham — Data Analytics Engineer";
export const size = {width:1200,height:630};
export const contentType = "image/png";
export default function Image() {return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:80,background:"#10212a",color:"#ecf4f0",fontFamily:"sans-serif"}}><div style={{fontSize:24,color:"#a7d8cb",letterSpacing:6}}>DATA · DIGITAL · AI</div><div style={{fontSize:90,marginTop:40}}>Raymond Pham</div><div style={{fontSize:34,marginTop:30,color:"#b5c6c5"}}>Data Analytics Engineer · Colgate-Palmolive</div></div>,size);}
