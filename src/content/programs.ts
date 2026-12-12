import {
  BookOpen,
  BriefcaseBusiness,
  Hammer,
  Handshake,
  Heart,
  HeartPulse,
  Leaf,
  Megaphone,
  Search,
  Sprout,
  Stethoscope,
  Target,
  TreePine,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import mhasiGirls from "@/assets/mhasi-girls.jpg";

export type Feature = { icon: LucideIcon; title: string; description: string };
export type Stat = { value: string; label: string };

/** The eight areas of focus of LHO's community work (from the constitution's objectives): shown on the home page and at the top of /programmes. */
export const communityAreas: Feature[] = [
  { icon: Users, title: "Community Engagement", description: "We listen, learn and work with local people to identify needs and shape practical responses." },
  { icon: BookOpen, title: "Education & Awareness", description: "We share knowledge and support learning that helps people make informed choices." },
  { icon: Stethoscope, title: "Health Information & Services", description: "We promote access to quality, affordable health information and services within communities." },
  { icon: HeartPulse, title: "Youth Empowerment", description: "We create space for young people to participate, develop skills and contribute to their communities." },
  { icon: Heart, title: "Women & Vulnerable Groups", description: "We support dignity, inclusion and opportunity for women and vulnerable community members." },
  { icon: BriefcaseBusiness, title: "Livelihoods & Economic Empowerment", description: "We encourage practical skills, entrepreneurship and sustainable ways for families to build resilience." },
  { icon: Sprout, title: "Sustainable Agriculture & Poultry", description: "We promote sustainable farming and poultry keeping for household income, food security and jobs." },
  { icon: Megaphone, title: "Advocacy & Community Mobilisation", description: "We bring people together around shared concerns and locally driven action." },
];

/* ---------- Hearts for the Earth Initiative ---------- */

export const heiFeatures: Feature[] = [
  { icon: TreePine, title: "Sustainable Nutrition", description: "Planting fruit-bearing trees to combat malnutrition in schools" },
  { icon: Leaf, title: "Climate Action", description: "Addressing environmental challenges through tree planting initiatives" },
  { icon: BookOpen, title: "Environmental Education", description: "Training students in sustainable practices and environmental stewardship" },
  { icon: Users, title: "Community Engagement", description: "Empowering communities through hands-on participation and leadership" },
];

export const heiStats: Stat[] = [
  { value: "100+", label: "Trees Planted" },
  { value: "6+", label: "Schools Reached" },
  { value: "200+", label: "Students Impacted" },
];

/* ---------- Menstrual Health Initiative / MHASI ---------- */

export const menstrualHealthFeatures: Feature[] = [
  { icon: Heart, title: "Dignity & Health", description: "Providing sanitary products to keep girls in school during menstruation" },
  { icon: Users, title: "Health Education", description: "Comprehensive education on menstrual health and hygiene management" },
  { icon: Target, title: "Breaking Barriers", description: "Eliminating stigma and barriers to education for young women" },
  { icon: BookOpen, title: "School Retention", description: "Ensuring girls don't miss school days due to lack of sanitary products" },
];

export const menstrualHealthStats: Stat[] = [
  { value: "35+", label: "Girls Supported" },
  { value: "80%", label: "School Attendance Rate" },
  { value: "10+", label: "Communities Reached" },
];

export type MhasiUpdate = {
  title: string;
  date: string;
  body: string[];
  highlights: string[];
  comingUp?: string[];
  gallery?: { src: typeof mhasiGirls; caption: string }[];
  /** Optional YouTube embed URL, e.g. https://www.youtube-nocookie.com/embed/VIDEO_ID */
  videoUrl?: string;
};

/** Newest first. Add new campaign updates to the top of this list. */
export const mhasiUpdates: MhasiUpdate[] = [
  {
    title: "Official Launch of MHASI 2026",
    date: "1 May 2026",
    body: [
      "Lenity Hearts Organisation officially launched the Menstrual Health Awareness and Support Initiative (MHASI 2026) through a virtual meeting that brought together volunteers, supporters, and community members.",
      "During the session, participants were introduced to the vision of the initiative, its objectives, planned activities, and opportunities to get involved. The launch marked the beginning of a campaign dedicated to promoting menstrual health awareness, challenging stigma, and creating safe spaces for meaningful conversations.",
    ],
    highlights: [
      "Official virtual launch completed",
      "New volunteers welcomed",
      "Campaign roadmap presented",
      "Community engagement initiated",
      "Advocacy campaign officially underway",
    ],
    comingUp: [
      "Weekly awareness posts",
      "Myth vs Fact series",
      "Real Stories campaign",
      "Community engagement",
      "Menstrual Hygiene Day activities",
      "Partnership outreach",
    ],
    gallery: [{ src: mhasiGirls, caption: "Girls supported through our menstrual health work" }],
  },
];

/* ---------- SEE: Skills for Economic Empowerment ---------- */

export const seeStages: Feature[] = [
  { icon: BookOpen, title: "Learn", description: "Participants acquire practical and market-relevant skills." },
  { icon: Hammer, title: "Apply", description: "Participants practise their skills and learn how to turn them into useful products or services." },
  { icon: Wallet, title: "Earn", description: "Participants learn entrepreneurship, financial literacy, marketing and pricing to turn skills into income." },
  { icon: TrendingUp, title: "Thrive", description: "Mentorship, follow-up and opportunity linkages help participants sustain and grow their economic activities." },
];

export const seeAreas = [
  "Practical skills development",
  "Entrepreneurship and financial literacy",
  "Practical application of skills",
  "Mentorship and follow-up",
  "Employment and market linkages",
  "Income-generating opportunities",
  "Economic self-reliance",
];

export const seeSkills = [
  "Digital skills",
  "Tailoring",
  "Hairdressing",
  "Baking & food processing",
  "Crafts",
  "Agribusiness",
  "Photography",
  "Graphic design",
  "Technical skills",
  "Other locally relevant skills",
];

export const seeBeneficiaries = [
  "Youth, particularly unemployed and underemployed young people",
  "People with limited access to skills-development opportunities",
  "Economically vulnerable community members",
  "People interested in using practical skills for employment or income generation",
];

export const seeApproach: Feature[] = [
  { icon: Search, title: "Start with the community", description: "The initiative begins with a community needs and opportunity assessment before selecting training areas." },
  { icon: Users, title: "Manageable cohorts", description: "SEE works with community-based cohorts that are small enough to give each participant real attention." },
  { icon: Handshake, title: "Grow through partnership", description: "The initiative grows gradually with volunteer trainers, mentors, businesses, training institutions and other stakeholders." },
];

export const seeOutcomes = [
  "Participants gain practical, market-relevant skills",
  "More young people turn skills into products, services and income",
  "Improved financial literacy and small-business know-how",
  "Stronger links between participants, mentors and local markets",
  "Greater economic self-reliance within households and communities",
];
