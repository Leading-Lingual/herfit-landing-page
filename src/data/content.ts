export type PillarId = "health" | "safety" | "career" | "finance";

export const navLinks = [
  { href: "/#about", label: "Why HerFit" },
  { href: "/about", label: "About" },
  { href: "/#story", label: "How it works" },
] as const;

export const hero = {
  title: "Everything she needs, in one place.",
  lede: "Track your health, stay safe, grow your career and build your income, with an experience that adapts to your life stage and needs.",
  tagline: "YOUR HEALTH. YOUR SAFETY. YOUR GROWTH.",
};

export const pillars: {
  id: PillarId;
  title: string;
  text: string;
  tone: string;
}[] = [
  {
    id: "health",
    title: "Health",
    text: "Cycle tracking, quick workouts for your goal and African-inspired meal plans.",
    tone: "bg-[#f4dde6] text-[#a23d73]",
  },
  {
    id: "safety",
    title: "Safety",
    text: "Support built in for when you need it, with your information kept private and protected.",
    tone: "bg-[#e1d6f1] text-[#5b3d96]",
  },
  {
    id: "career",
    title: "Career",
    text: "Jobs, internships and salary insights to help you take the next step.",
    tone: "bg-[#fde6d2] text-[#b8691a]",
  },
  {
    id: "finance",
    title: "Finance",
    text: "Build a healthier, safer and more independent future, at your own pace.",
    tone: "bg-[#e8d9ea] text-[#67395f]",
  },
];

export const appFeatures = [
  {
    title: "Your day, at a glance",
    text: "See your cycle phase and energy, with gentle suggestions for exercise, learning and new tasks.",
  },
  {
    title: "Quick actions",
    text: "Save, set reminders and explore tips without digging through menus.",
  },
  {
    title: "Recommended for you",
    text: "Short routines like a 5-minute stress reset or a 10-minute full body workout.",
  },
];

export const appTiles = [
  { title: "My Cycle", text: "Day 6 of 28 · Follicular phase" },
  { title: "Fitness & Movement", text: "Quick workouts for your goal" },
  { title: "Nutrition", text: "African-inspired meal ideas and plans" },
  {
    title: "Career & Opportunities",
    text: "Jobs, internships, salary insights",
  },
];

export const steps = [
  {
    src: "/images/onboarding-1.png",
    w: 420,
    h: 468,
    alt: "HerFit welcome screen with health, safety, career and finance icons",
    title: "Tell us your stage of life",
    text: "Studying, building a career, running a business or growing a family. HerFit adapts to where you are.",
  },
  {
    src: "/images/onboarding-2.png",
    w: 420,
    h: 410,
    alt: "HerFit life stage selection screen",
    title: "Personalise your space",
    text: "Share a little about yourself so your recommendations fit your goals and stage of life.",
  },
  {
    src: "/images/onboarding-3.png",
    w: 420,
    h: 443,
    alt: "HerFit personal info screen",
    title: "Stay private and protected",
    text: "Your information stays private, with safety support built in for when you need it.",
  },
];
