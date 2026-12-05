"use client";
import { useEffect, useRef } from "react";
import { bindContact } from "@/lib/contact-ui.mjs";
import "./contact.css";
export default function ContactView({ markup }: { markup: string }) {
 const ref = useRef<HTMLDivElement>(null);
 useEffect(() => { if(ref.current) return bindContact(ref.current); }, []);
 return <div className="nfc-page" ref={ref} dangerouslySetInnerHTML={{__html:markup}} />;
}
