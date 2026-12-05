import type { Metadata } from "next";
import { profile } from "@/app/data/profile";
import { getPrivateCard, cardPath } from "@/lib/private-card";
import { renderContact } from "@/lib/contact-ui.mjs";
import ContactView from "@/app/components/contact/ContactView";
export const dynamic = "force-static";
export const metadata: Metadata = {
 title: "Phạm Thành Đạt · Raymond Pham",
 description: "Data Analytics Engineer · Colgate-Palmolive. Explore my work and connect with me.",
 robots: {index:false,follow:false},referrer:"no-referrer",alternates:{canonical:null},
};
export default function ContactCardPage() {
 const card=getPrivateCard();
 const emails=[{label:"Work email",address:profile.email},...card.emails.map(e=>({label:e.label,address:e.address}))].filter((e,i,all)=>e.address && all.findIndex(a=>a.address===e.address)===i);
 return <ContactView markup={renderContact({...profile,phone:profile.phoneCard,emails,payments:card.payments,zalo:card.zalo.url,whatsapp:card.whatsapp,vcf:cardPath("contact.vcf")})} />;
}
