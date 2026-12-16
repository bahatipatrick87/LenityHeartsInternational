export type ArticleBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: { lead?: string; text: string }[] };

type ArticleBase = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  /** ISO date used for sorting and metadata. */
  date: string;
  /** Human-readable date as supplied. */
  displayDate: string;
};

export type Article =
  | (ArticleBase & { kind: "internal"; body: ArticleBlock[] })
  | (ArticleBase & { kind: "external"; href: string; source: string });

export const articles: Article[] = [
  {
    kind: "external",
    slug: "volunteer-of-the-month-november-2025",
    title: "Volunteer of the Month: November 2025",
    excerpt:
      "Meet our incredible volunteer of the month! Their dedication and passion for community service exemplifies what it means to rise by lifting others. Learn about their inspiring contributions to Lenity Hearts Organisation.",
    author: "Lenity Hearts Organisation",
    date: "2025-11-01",
    displayDate: "November 2025",
    source: "LinkedIn",
    href: "https://www.linkedin.com/posts/lenityheartsinternational_lenityhearts-volunteersmakeadifference-werisebyliftingothers-activity-7400960157540683776-Fxyy",
  },
  {
    kind: "internal",
    slug: "empowering-communities-journey",
    title: "Empowering Communities: The Journey of Lenity Hearts Organisation",
    excerpt:
      "In a world where challenges such as unequal access to quality education, healthcare, and economic opportunities persist, the need for sustainable community empowerment has never been greater.",
    author: "Ssekyewa Jessy Kavuma",
    date: "2025-02-02",
    displayDate: "2 February 2025",
    body: [
      { type: "h2", text: "Introduction" },
      { type: "p", text: "In a world where challenges such as unequal access to quality education, healthcare, and economic opportunities persist, the need for sustainable community empowerment has never been greater. At Lenity Hearts Organisation, our passion stems from the belief that every individual deserves a chance to thrive. Guided by our motto, “We rise by lifting others,” we are dedicated to creating a ripple effect of positive change within communities." },
      { type: "h2", text: "The Root of Our Journey" },
      { type: "p", text: "The idea behind Lenity Hearts Organisation was born out of personal experiences and observations of how communities struggle with systemic barriers. Witnessing the disparities in education and healthcare access first-hand inspired me to act. I envisioned an organisation where collaboration, transparency, and respect are at the forefront—an organisation that not only addresses immediate needs but also lays the foundation for long-term development." },
      { type: "h2", text: "Our Mission and Vision" },
      { type: "p", text: "Our mission is clear: to empower communities and ensure that everyone has access to quality education, healthcare, and sustainable livelihoods. We focus on:" },
      {
        type: "list",
        items: [
          { lead: "Education", text: "Providing resources, mentorship, and support to learners and educators alike." },
          { lead: "Healthcare", text: "Promoting access to essential services and health education." },
          { lead: "Sustainable Development", text: "Encouraging eco-friendly practices and economic opportunities that uplift entire communities." },
        ],
      },
      { type: "h2", text: "Core Pillars of Our Work" },
      { type: "h3", text: "1. Community Engagement" },
      { type: "p", text: "We believe that sustainable change begins with listening. By engaging directly with community members, we identify their unique challenges and co-create solutions that are both practical and impactful." },
      { type: "h3", text: "2. Transparency and Accountability" },
      { type: "p", text: "Trust is the foundation of any successful initiative. We maintain open communication with our stakeholders, ensuring every resource is used effectively and responsibly." },
      { type: "h3", text: "3. Collaboration" },
      { type: "p", text: "No single organisation can address all challenges alone. We partner with local leaders, government agencies, and international organisations to amplify our impact." },
      { type: "h3", text: "4. Empowerment Through Education" },
      { type: "p", text: "Education is a powerful tool for transformation. From supporting girls in schools to providing professional development for teachers, we ensure that education reaches those who need it most." },
      { type: "h2", text: "Programmes and Initiatives" },
      { type: "h3", text: "Girls' Education Support" },
      { type: "p", text: "We provide scholarships, mentorship, and sanitary products to ensure girls remain in school and achieve their full potential." },
      { type: "h3", text: "Teacher Training and Development" },
      { type: "p", text: "Equipping educators with modern teaching methods and resources to improve learning outcomes." },
      { type: "h3", text: "Environmental Conservation" },
      { type: "p", text: "Through tree-planting campaigns and waste management programmes, we promote sustainability and environmental stewardship." },
      { type: "h3", text: "Healthcare Outreach" },
      { type: "p", text: "Offering medical camps, health education, and support for underserved communities." },
      { type: "h2", text: "Challenges We Face" },
      { type: "p", text: "Like many grassroots organisations, we encounter challenges such as limited funding, logistical constraints, and changing community needs. However, these obstacles fuel our determination to innovate and adapt." },
      { type: "h2", text: "Success Stories" },
      { type: "p", text: "Every smile, every child who stays in school, and every community member who gains access to healthcare is a success story. These moments remind us why we do what we do and inspire us to keep moving forward." },
      { type: "h2", text: "Looking Ahead" },
      { type: "p", text: "The journey of Lenity Hearts Organisation is just beginning. We envision a future where:" },
      {
        type: "list",
        items: [
          { text: "Every child has access to quality education." },
          { text: "Communities are empowered to sustain themselves economically." },
          { text: "Healthcare is accessible to all, regardless of socio-economic status." },
          { text: "Environmental conservation becomes a shared responsibility." },
        ],
      },
      { type: "h2", text: "How You Can Get Involved" },
      { type: "p", text: "Change is a collective effort. Whether through donations, volunteering, or simply spreading the word, your support can make a difference. Together, we can create a world where everyone has the opportunity to thrive." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "At Lenity Hearts Organisation, we are more than an organisation—we are a movement. A movement rooted in compassion, driven by action, and sustained by the belief that when we rise, we lift others with us. Join us on this journey, and let's empower communities together." },
    ],
  },
];

export const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export function getInternalArticle(slug: string) {
  const article = articles.find((a) => a.slug === slug);
  return article?.kind === "internal" ? article : undefined;
}

export function articleHref(article: Article) {
  return article.kind === "external" ? article.href : `/stories/${article.slug}`;
}
