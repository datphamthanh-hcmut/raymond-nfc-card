import SectionHeading, { Section } from "./SectionHeading";
import { education } from "@/app/data/profile";
export default function Education() {
 return <Section id="education"><SectionHeading eyebrow="Always learning" title={<>Building a <span className="silver-text">deeper foundation.</span></>} />
 <div className="mt-12 grid gap-5">{education.map(e=><article key={e.school} className="panel rounded-3xl p-6 sm:p-8"><p className="eyebrow">{e.period}</p><h3 className="mt-3 font-heading text-2xl">{e.degree}</h3><p className="mt-4 text-muted-foreground">Current studies include {e.notes.join(", ")}.</p></article>)}</div></Section>;
}
