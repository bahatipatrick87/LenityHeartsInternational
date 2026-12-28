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
    name: "Ssekyewa Jessy Kavuma",
    role: "Co-Founder & Executive Director",
    email: "phenomjessy@gmail.com",
    bio: "Jessy is an educator, community leader and advocate for social transformation. With a background in Education (Mathematics and Geography), he has dedicated his work to empowering young people, supporting girls in school and promoting environmental conservation. He leads Lenity Hearts Organisation with a commitment to transparency, collaboration and growth, guided by leadership rooted in compassion and service. His vision is simple but powerful: when one person rises, a community rises with them.",
    linkedin: "https://www.linkedin.com/in/ssekyewa-jessy-20a4b0206/",
    photo: "/images/team/jessy-ssekyewa-kavuma.jpg",
  },
  {
    name: "Namugerwa Elizabeth",
    role: "Co-Founder & Vice Executive Director",
    email: "elizabethbethliz001@gmail.com",
    photo: "/images/team/elizabeth-namugerwa.jpg",
    bio: "Elizabeth is a co-founder and the Vice Executive Director of Lenity Hearts Organisation. She is passionate about community transformation, the empowerment of women and children, and economic development. Determined and hardworking, she brings thoughtful insight and guidance to the organisation's programmes and strategic direction. She champions initiatives that promote sustainable livelihoods, social inclusion and long-term community impact, driven by her belief that people can build better futures for themselves and their communities.",
  },
  {
    name: "Muwanguzi Moses",
    role: "Co-Founder & Secretary",
    email: "muwanguzimoses.org@gmail.com",
    bio: "Moses is a farmer, leader and procurement professional, and a strong supporter of sustainable development. He is deeply passionate about environmental protection and community empowerment. At Lenity Hearts Organisation, he oversees coordination, communication and organisational structure within the team. Beyond his leadership role, Moses is a sportsman and entrepreneur with a heart for service and youth development. He believes change begins when people step forward and take responsibility for their communities.",
    photo: "/images/team/moses-muwanguzi-portrait.jpg",
  },
  {
    name: "Nabibisi Racheal",
    role: "Co-Founder & Finance Secretary / Treasurer",
    email: "rachealrenah092@gmail.com",
    photo: "/images/team/racheal-nabibisi.jpg",
    bio: "Racheal is a professional teacher with a Bachelor of Arts with Education from Makerere University. She is passionate about children's welfare, women's empowerment and community well-being. As Treasurer, she keeps the organisation's finances accountable and ensures transparency in how every resource is managed. She also oversees welfare and support during community activities. Racheal values dignity, respect and professionalism, and brings warmth, clarity and structure to the team's work.",
  },
  {
    name: "Nakanjako Patricia Pamela",
    role: "Public Relations Officer",
    bio: "Patricia is the Public Relations Officer of Lenity Hearts Organisation. She looks after how LHO communicates with the communities it serves, its partners and its supporters, sharing the stories, campaigns and programme updates that show the difference our work makes. Through her role, she helps build trust and lasting relationships, making sure every message reflects LHO's values of transparency, respect and community-led action.",
    email: "patriciapamnakanjako@gmail.com",
    photo: "/images/team/patricia-nakanjako.jpg",
  },
  {
    name: "Nakakembo Brenda",
    role: "Programmes Manager",
    bio: "Brenda is the Programmes Manager of Lenity Hearts Organisation. She oversees the planning and delivery of LHO's programmes, including the Hearts for the Earth Initiative, the Menstrual Health Initiative and MHASI 2026, and Skills for Economic Empowerment. Working closely with communities, volunteers and partners, she helps turn plans into practical action on the ground, follows progress and makes sure each activity responds to real local needs.",
    email: "brendahpercy@gmail.com",
  },
  {
    name: "Bahati Patrick",
    role: "Partnerships & Research Mobilisation",
    bio: "Patrick is part of LHO's Partnerships and Research Mobilisation team, led by Namugerwa Elizabeth. The team connects Lenity Hearts Organisation with partners, funders and institutions that share its mission, and gathers the research and evidence that shape new programmes and proposals. By identifying funding opportunities, supporting grant applications and grounding decisions in real data, Patrick helps LHO grow its reach while staying accountable to the communities it serves.",
    photo: "/images/team/patrick-bahati.jpg",
  },
  {
    name: "Kiyemba Steven",
    role: "Partnerships & Research Mobilisation",
    bio: "Steven is part of LHO's Partnerships and Research Mobilisation team, led by Namugerwa Elizabeth. The team builds strategic partnerships and stakeholder relationships, identifies funding opportunities and mobilises the resources that keep LHO's programmes going. Steven also helps carry out research that supports evidence-based project development, so that every partnership and proposal reflects the real needs of the communities LHO serves.",
    photo: "/images/team/steven-kiyemba.jpg",
  },
];
