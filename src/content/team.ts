export type Leader = {
  name: string;
  role: string;
  /** Leave unset until the person supplies one; the card then shows name and role only. */
  bio?: string;
  /**
   * Address from the constitution's office-bearer list. When unset, the Email button writes to the organisation
   * inbox (site.email) for this person's attention. Personal phone numbers are deliberately not published.
   */
  email?: string;
  linkedin?: string;
  photo?: string;
};

export const leaders: Leader[] = [
  {
    name: "Ssekyewa Jessy",
    role: "Co-Founder & Executive Director",
    email: "phenomjessy@gmail.com",
    bio: "Jessy is an educator, community leader, and advocate for social transformation. With a background in Education (Mathematics & Geography), he has dedicated his work to empowering young people, supporting girls in schools, and promoting environmental conservation. Jessy believes in leadership rooted in compassion and service, and he continues to guide Lenity Hearts Organisation with a strong commitment to transparency, collaboration, and growth. His vision is simple but powerful — when one person rises, a community rises with them.",
    linkedin: "https://www.linkedin.com/in/ssekyewa-jessy-20a4b0206/",
    photo: "/images/team/jessy-ssekyewa.jpg",
  },
  {
    name: "Namugerwa Elizabeth",
    role: "Co-Founder & Vice Executive Director",
    email: "elizabethbethliz001@gmail.com",
    bio: "Elizabeth is a co-founder and the Vice Executive Director of Lenity Hearts Organisation, with a strong passion for community transformation, women and children empowerment, and economic development. She is known for her brilliance, determination, and hardworking nature, bringing thoughtful insight and guidance to the organisation's programmes and strategic direction. In her leadership role, Elizabeth supports initiatives that promote sustainable livelihoods, social inclusion, and long-term community impact, driven by her belief in empowering people to build better futures for themselves and their communities.",
  },
  {
    name: "Muwanguzi Moses",
    role: "Co-Founder & Secretary",
    email: "muwanguzimoses.org@gmail.com",
    bio: "Moses is a farmer, leader, procurement professional, and strong supporter of sustainable development. He is deeply passionate about environment protection and community empowerment. At Lenity Hearts Organisation, he ensures coordination, communication, and organisational structure within the team. Beyond leadership, Moses is a sportsman and entrepreneur with a heart for service and youth development. He believes that change begins when people are willing to step forward and take responsibility for their communities.",
    photo: "/images/team/moses-muwanguzi-portrait.jpg",
  },
  {
    name: "Nabibisi Racheal",
    role: "Co-Founder & Finance Secretary / Treasurer",
    email: "rachealrenah092@gmail.com",
    bio: "Racheal holds a Bachelor's Degree in Arts with Education from Makerere University and is a professional teacher. She is passionate about children's welfare, women empowerment, and strengthening community well-being. As the organisation's Treasurer, she maintains financial accountability and ensures transparency in all resource management. She also oversees welfare and support systems during community activities. Racheal values dignity, respect, and professionalism — and she brings warmth, clarity, and structure to the work we do.",
  },
  {
    name: "Nakanjako Patricia Pamela",
    role: "Public Relations Officer",
    email: "patriciapamnakanjako@gmail.com",
  },
  {
    name: "Nakakembo Brenda",
    role: "Programmes Manager",
    email: "brendahpercy@gmail.com",
  },
];
