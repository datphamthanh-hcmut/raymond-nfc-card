/** Public professional profile. Add only details you want visitors to see. */
export const profile = {
  name: "Phạm Thành Đạt", nameAscii: "Pham Thanh Dat", nickname: "Raymond",
  title: "Data Analytics Engineer", company: "Colgate-Palmolive", location: "Vietnam",
  careerStart: "12/2026", email: "raymondpham.mlops@gmail.com", phone: "+84 382 906 901", phoneHref: "tel:+84382906901", phoneCard: "0382 906 901",
  linkedin: "https://www.linkedin.com/in/raymond-log/", github: "", site: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  zalo: "https://zalo.me/0382906901", whatsapp: "https://wa.me/84382906901?s=p", facebook: "https://www.facebook.com/thanhdatpham.uit", portfolio: "https://raymondpham.vercel.app/", resume: "", initials: "RP",
  avatar: "/assets/avatar.jpg", avatarPosition: "50% 39%",
  intro: "I connect data, technology and everyday operations to make work clearer, simpler and more effective.",
  summary: "Raymond Pham — Data Analytics Engineer at Colgate-Palmolive, with a background in data analytics and a growing focus on AI and practical digital solutions.",
};
export const stats = [
  { value: "Digital", label: "Engineering & operations" },
  { value: "Data", label: "Analytics & decision support" },
  { value: "AI", label: "Learning through practice" },
  { value: "People", label: "Collaboration & ownership" },
];
export const focusAreas = [
  {title:"Digital operations", body:"Understanding how people work, connecting systems and improving everyday processes.", tags:["Process improvement", "Systems", "Operations"]},
  {title:"Data & business insight", body:"Turning business questions into analysis that helps teams make informed decisions.", tags:["Analytics", "Forecasting", "Root-cause analysis"]},
  {title:"Applied AI", body:"Exploring useful AI workflows, checking the results and learning where they add value.", tags:["Generative AI", "Machine learning", "Human review"]},
  {title:"Tools for learning", body:"Building small, practical tools to support consistent study and personal progress.", tags:["IELTS", "Study planning", "Experimentation"]},
];
export type Role = {company:string;companyNote?:string;url?:string;role:string;period:string;current?:boolean;summary:string};
export const experience: Role[] = [
 {company:"Colgate-Palmolive",role:"Digital Engineer",period:"Dec 2026 — Present",current:true,summary:"Building on a background in analytics to support digital solutions, connected operations and process improvement."},
 {company:"Colgate-Palmolive",role:"Data Analytics Engineer",period:"Previous role",summary:"Worked on demand forecasting and root-cause analysis to support operational decisions and continuous improvement."},
 {company:"Kamereo",role:"Data analytics",period:"Earlier experience",summary:"Worked on SKU and category analysis, last-mile cost and pricing tools, and campaign recommendations."},
];
export type Project = {name:string;context:string;period:string;url?:string;headline:string;metric?:{value:string;label:string};points:string[];stack:string[]};
export const projects: Project[] = [
 {name:"IELTS Reading Lab",context:"Personal learning project",period:"2026",headline:"A personal workspace for turning reading passages into vocabulary practice.",points:["Organize passages, vocabulary and revision in one place.","Track mistakes to understand what needs more practice."],stack:["Vocabulary", "Flashcards", "Learning tools"]},
 {name:"Study & Task Board",context:"Personal productivity project",period:"2026",headline:"Bringing exam preparation and everyday tasks into a clearer plan.",points:["Organize study sessions, priorities and deadlines.","Connect daily actions with longer-term learning goals."],stack:["Planning", "Progress tracking", "Personal tools"]},
 {name:"OCR Address Segmentation",context:"Advanced Algorithms · Coursework",period:"2026",headline:"Exploring how to recover structured Vietnamese addresses from noisy OCR text.",points:["Separate street, ward and province using independent reference lists.","Compare approaches under spelling errors, missing accents and merged words."],stack:["Python", "Algorithms", "Fuzzy matching"]},
];
export const skills = [
 {group:"Data & analysis",items:["Business analytics", "Demand forecasting", "Root-cause analysis"]},
 {group:"Digital operations",items:["Process improvement", "Requirements analysis", "Cross-functional collaboration"]},
 {group:"Learning & experimentation",items:["Python", "Machine learning", "Generative AI", "Algorithms"]},
];
export const education: {school:string;degree:string;period:string;grade?:string;notes:string[]}[] = [
 {school:"Postgraduate studies",degree:"Computer Science",period:"In progress",notes:["Advanced Algorithms", "Advanced System Architectures", "Mathematical Foundations"]},
];
export const certifications: {issuer:string;name:string;url?:string;pdf?:string;preview?:{src:string;width:number;height:number}}[] = [];
