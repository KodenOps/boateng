import horleytech from "../assets/horleytech.jpg";
import pinkpanda from "../assets/pinkpanda.jpg";
import ananse from "../assets/ananse.jpg";

export const contact = {
  name: "Mary Boateng",
  role: "Social Media Creative & Editor",
  email: "themaryboat@gmail.com",
  phone: "+234 708 480 7465",
  tel: "+2347084807465",
  whatsapp: "https://wa.me/2347084807465",
  base: "West Africa",
  instagram: "https://www.instagram.com/",
};

export type Metric = { label: string; value: number; suffix?: string };

export type CaseStudy = {
  index: string;
  brand: string;
  sector: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  strategy: string[];
  result: string[];
  metrics: Metric[];
  theme: "ink" | "blush" | "moss";
};

export const caseStudies: CaseStudy[] = [
  {
    index: "01",
    brand: "Horleytech",
    sector: "Tech retail — Lagos",
    image: horleytech,
    imageAlt: "Gadgets and accessories arranged on a dark surface",
    summary:
      "A tech retailer with a loyal following and a feed that only ever sold.",
    challenge:
      "Horleytech's content was heavily sales-driven. Posts focused almost entirely on promoting products. The brand already had a loyal following, but the content lacked variety and value beyond sales, which limited deeper engagement with the audience.",
    strategy: [
      "Rebalanced the feed from pure promotion to a mix of value and product.",
      "Added tech tips and device care insights people could actually use.",
      "Brought in industry news, updates and educational gadget content.",
    ],
    result: [
      "Engagement grew as followers started saving and replying to educational posts.",
      "The brand became a trusted tech resource, not only a shop.",
      "A balanced feed that attracts both buyers and tech enthusiasts.",
    ],
    metrics: [
      { label: "Impressions", value: 101, suffix: "K" },
      { label: "Engagement", value: 25, suffix: "K" },
      { label: "Accounts reached", value: 39.4, suffix: "K" },
      { label: "New followers", value: 4, suffix: "K" },
    ],
    theme: "ink",
  },
  {
    index: "02",
    brand: "Pink Panda",
    sector: "Hospitality & bakery — Accra",
    image: pinkpanda,
    imageAlt: "Hands lifting a pastry in a warm cafe",
    summary:
      "Beautiful pastries, static photos, and a feed that never felt like a place to be.",
    challenge:
      "The brand's social presence lacked engagement and emotional connection. Posts were mostly static product shots and basic videos, with no storytelling or personality. The content felt flat and did not resonate strongly with the audience.",
    strategy: [
      "Shifted from product display to human-centred lifestyle storytelling.",
      "Put people in the frame so followers could see themselves in the brand.",
      "Rewrote captions for warmth: stronger hooks, softer tone, real conversation.",
    ],
    result: [
      "Noticeable rise in engagement and audience interaction.",
      "More comments, shares and conversations around posts.",
      "Steady page growth as the content became relatable and easy to join.",
    ],
    metrics: [
      { label: "Impressions", value: 55.4, suffix: "K" },
      { label: "Engagement", value: 5, suffix: "K" },
      { label: "Accounts reached", value: 7.9, suffix: "K" },
      { label: "New followers", value: 2.3, suffix: "K" },
    ],
    theme: "blush",
  },
  {
    index: "03",
    brand: "Ananse Collective",
    sector: "Branding & design agency — Accra",
    image: ananse,
    imageAlt: "African inspired prints and design tools on a studio desk",
    summary:
      "A studio full of talent with no clear social strategy to show it off.",
    challenge:
      "Despite their creative strengths, the agency lacked a clear social media strategy. Their online presence did not fully showcase their capabilities or connect with their audience, which limited engagement and visibility.",
    strategy: [
      "Built structured content calendars across graphics, animation, illustration, live sessions and video.",
      "Put the in-house illustrators, designers and animators in front of the audience.",
      "Added educational content on design principles, genres and brand identity.",
    ],
    result: [
      "Stronger audience connection and a more engaged community.",
      "Live sessions that drew real participation and conversation.",
      "A digital presence that finally reflects the studio's vision and culture.",
    ],
    metrics: [
      { label: "Impressions", value: 7, suffix: "K" },
      { label: "Engagement", value: 1, suffix: "K" },
      { label: "Accounts reached", value: 2.3, suffix: "K" },
      { label: "New followers", value: 525 },
    ],
    theme: "moss",
  },
];

export const services = [
  {
    title: "Content Creation",
    blurb:
      "Content made for the feed and for the story behind it. Scripted, shot or edited to fit the platform.",
    items: ["Video editing & scripting", "UGC content", "Graphic design", "Page management"],
  },
  {
    title: "Social Media Management",
    blurb:
      "The day-to-day that keeps a brand consistent: planning, publishing, replying and reporting.",
    items: ["Strategy & content calendars", "Community management", "Instagram & TikTok SEO", "Monthly reporting"],
  },
  {
    title: "Content Strategy",
    blurb:
      "A clear plan for what to say, who to say it to, and why it matters to them.",
    items: ["Audience & platform research", "Pillars and formats", "Story frameworks", "Campaign planning"],
  },
  {
    title: "Copywriting",
    blurb:
      "Words that sound like the brand and give people a reason to stop scrolling.",
    items: ["Captions & hooks", "Email newsletters", "Brand voice guides", "Calls to action"],
  },
  {
    title: "Reporting & Insight",
    blurb:
      "Numbers translated into decisions, not just screenshots in a deck.",
    items: ["Data & metric interpretation", "Performance reviews", "Content testing", "Growth tracking"],
  },
];

export const hardSkills = [
  "Video editing",
  "Content creation",
  "Graphic design",
  "Content strategy",
  "Community management",
  "Copywriting",
  "Instagram & TikTok SEO",
  "Data & metric interpretation",
];

export const softSkills = [
  "Creativity & innovation",
  "Strategic thinking",
  "Storytelling & communication",
  "Time management",
  "Collaboration & teamwork",
  "Flexibility & adaptability",
  "Empathy & emotional intelligence",
];

export const certifications = [
  { title: "Social Media Management", issuer: "Coursera" },
  { title: "Social Media Marketing", issuer: "HubSpot" },
  { title: "Fundamentals of Digital Marketing", issuer: "Google Digital Skills" },
  { title: "Email Marketing", issuer: "HubSpot" },
];

export const experience = [
  { role: "Social Media Manager", place: "Horleytech", city: "Lagos", note: "Tech retail" },
  { role: "Social Media Marketer", place: "DataFluent Academy", city: "Abuja", note: "Education" },
  { role: "Digital Strategist", place: "Ananse Collective", city: "Accra", note: "Creative agency" },
  { role: "Digital Marketing Assistant", place: "ErrandMedia", city: "Lagos", note: "Media" },
];

export const reasons = [
  {
    title: "Detail is the strategy.",
    body: "Every post, plan and campaign is built precisely, so it lines up with the brand's voice and goal.",
  },
  {
    title: "Safe work is forgettable.",
    body: "I look for the angle nobody else would try, so the content stands out in a crowded feed.",
  },
  {
    title: "Partnership, not a login.",
    body: "I work closely with teams, clients and stakeholders so that execution is smooth and the wins are shared.",
  },
  {
    title: "The story comes first.",
    body: "People remember how a brand made them feel. I build the feeling before I build the post.",
  },
];
