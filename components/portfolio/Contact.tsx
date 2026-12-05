import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "./SectionHeading";
import { profile } from "@/app/data/profile";
export default function Contact() {
 const channels=[{label:"Email",href:profile.email ? `mailto:${profile.email}` : "",value:profile.email},{label:"Phone",href:profile.phoneHref,value:profile.phone},{label:"LinkedIn",href:profile.linkedin,value:"LinkedIn"},{label:"GitHub",href:profile.github,value:"GitHub"}].filter(c=>c.href);
 return <Section id="contact"><div className="panel rounded-[32px] p-7 sm:p-12"><p className="eyebrow">Let’s connect</p><h2 className="mt-4 font-heading text-4xl font-semibold">Good work starts with <span className="silver-text">a conversation.</span></h2><p className="mt-5 max-w-xl text-muted-foreground">Always interested in thoughtful conversations about data, digital operations and practical AI.</p><div className="mt-8 flex flex-wrap gap-3">{channels.map(c=><Button key={c.label} asChild variant="outline"><a href={c.href} rel="noreferrer">{c.value}</a></Button>)}<Button asChild variant="silver"><Link href="/card">Open my digital card →</Link></Button></div></div></Section>;
}
