import {
  Accessibility,
  Handshake,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

/*
 * Facts taken from the Constitution of Lenity Hearts (community-based organisation, Luweero District).
 * Keep this file in step with the constitution when it is amended.
 */

export type Value = { icon: LucideIcon; title: string; description: string };

/** Core values (constitution, Article 2). */
export const coreValues: Value[] = [
  { icon: Sparkles, title: "Integrity", description: "We are honest and ethical in everything we do." },
  { icon: Scale, title: "Accountability", description: "We answer to our members and communities for our decisions and resources." },
  { icon: ShieldCheck, title: "Transparency", description: "We share how we work, how decisions are made and how funds are used." },
  { icon: Accessibility, title: "Equality & Inclusion", description: "Everyone deserves the same chance to take part and benefit." },
  { icon: HeartHandshake, title: "Respect for Human Dignity", description: "We treat every person with dignity and care." },
  { icon: Users, title: "Youth Participation", description: "Young people help shape and lead the work, not just receive it." },
  { icon: Handshake, title: "Teamwork", description: "We achieve more by working together, with each other and with communities." },
];

/** Objectives (constitution, Article 2). */
export const objectives = [
  "Promote access to quality and affordable health information and services within communities.",
  "Promote education and skills development among young people.",
  "Support vulnerable youth to access educational opportunities.",
  "Promote economic empowerment and sustainable livelihoods among youth and community members.",
  "Promote entrepreneurship, vocational skills and income-generating activities.",
  "Promote sustainable agriculture among young people and households.",
  "Promote poultry farming as a source of income, food security and employment.",
  "Encourage youth participation in community development and decision-making.",
];

/** Executive Committee office bearers (constitution, Article 4). */
export const executiveCommittee = [
  { role: "Executive Director / Chairperson", name: "Ssekyewa Jessy Kavuma" },
  { role: "Vice Executive Director / Vice Chairperson", name: "Namugerwa Elizabeth" },
  { role: "Secretary", name: "Muwanguzi Moses" },
  { role: "Finance Secretary / Treasurer", name: "Nabibisi Racheal" },
];

/** How the organisation is governed (constitution, Articles 4, 5 and 15). */
export const generalAssembly = [
  "Our supreme decision-making body, made up of all eligible members.",
  "Meets at least once a year at the Annual General Meeting to review activities, finances and plans.",
  "Approves strategy, annual work plans, budgets, reports and any change to the constitution.",
];

export const executiveCommitteeFacts = [
  "Provides overall leadership and oversight, meeting at least every quarter.",
  "Office bearers serve renewable three-year terms, elected fairly by secret ballot.",
  "Decisions are made by consensus wherever possible.",
];

/** Financial controls (constitution, Article 10). */
export const financialControls = [
  "One organisational bank account, held with Stanbic Bank, Luweero Branch.",
  "At least two authorised signatories for financial transactions.",
  "Every expense supported by proper documentation.",
  "Funds used only for approved purposes and never for any member's personal benefit.",
  "Annual financial statements and proper books of account.",
  "Independent examination or audit of accounts where required.",
];

/** Safeguarding commitments (constitution, Article 13). */
export const safeguarding = [
  "Zero tolerance of sexual exploitation and abuse.",
  "No harassment or discrimination of any kind.",
  "Protection of children and vulnerable people from abuse.",
  "Confidential, responsible handling of personal information.",
  "Clear procedures for reporting safeguarding concerns.",
  "Appropriate action against anyone who breaches these standards.",
  "Staff, volunteers and partners who understand their safeguarding responsibilities.",
];

/** Who we collaborate with (constitution, Article 18). */
export const partnerTypes = [
  "Local government authorities",
  "Schools and educational institutions",
  "Health facilities",
  "Youth groups",
  "Community-based organisations",
  "Faith-based organisations",
  "Farmer and poultry groups",
  "National and international NGOs",
  "Development partners",
];
