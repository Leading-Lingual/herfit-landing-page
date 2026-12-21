import type { PillarId } from "@/data/content";

export const aboutAudiences = [
  { title: "Students", text: "Explore wellbeing guidance and find opportunities as you learn and plan what comes next." },
  { title: "Career builders", text: "Keep personal wellbeing in view while discovering roles, internships, and career resources." },
  { title: "Entrepreneurs", text: "Find useful resources and support while building a business and working toward financial goals." },
  { title: "Women at every stage", text: "Shape your space around changing priorities, from everyday health to longer-term growth." },
];

export const aboutFeatures: {
  id: PillarId;
  number: string;
  name: string;
  intro: string;
  details: string[];
  benefit: string;
}[] = [
  {
    id: "health",
    number: "01",
    name: "Health and wellness",
    intro: "Understand your body and build routines that work for your real life.",
    details: [
      "Track your menstrual cycle and learn about the phases you move through.",
      "Find quick workouts and movement ideas that fit your goals and available time.",
      "Explore African-inspired meal ideas and practical nutrition guidance.",
    ],
    benefit: "A clearer view of your wellbeing, with manageable ways to care for yourself day by day.",
  },
  {
    id: "safety",
    number: "02",
    name: "Safety and support",
    intro: "Keep personal wellbeing and support close, with privacy in mind.",
    details: [
      "Access safety resources and guidance from within your personal space.",
      "Keep your profile and preferences together so your experience feels considered.",
      "Review privacy information and account settings as you use the app.",
    ],
    benefit: "Helpful information is easier to return to, while your personal details remain yours to manage.",
  },
  {
    id: "career",
    number: "03",
    name: "Career and opportunities",
    intro: "Take practical next steps in your studies, work, or business.",
    details: [
      "Discover job and internship opportunities in one place.",
      "Explore salary insights to help you make more informed career decisions.",
      "Find guidance that supports you as you learn, work, and grow professionally.",
    ],
    benefit: "Spend less time searching across different places and more time moving toward your next opportunity.",
  },
  {
    id: "finance",
    number: "04",
    name: "Finance and independence",
    intro: "Build confidence around your financial goals at your own pace.",
    details: [
      "Find approachable resources to support your financial wellbeing.",
      "Connect personal growth with the opportunities and goals that matter to you.",
      "Use your HerFit space to keep relevant tools and next steps together.",
    ],
    benefit: "A more joined-up way to work toward a secure and independent future.",
  },
];

export const aboutSteps = [
  {
    number: "01",
    title: "Create your account",
    text: "Sign up and complete the guided profile setup to make your HerFit space your own.",
  },
  {
    number: "02",
    title: "Choose what matters now",
    text: "Share your life stage and goals so you can focus on the parts of health, safety, career, and finance that are relevant to you.",
  },
  {
    number: "03",
    title: "Explore at your pace",
    text: "Use quick actions, recommendations, and resources when you need them, and return as your needs change.",
  },
];
