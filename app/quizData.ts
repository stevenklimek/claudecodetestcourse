export type Personality =
  | "bold-adventurer"
  | "cozy-classic"
  | "sweet-enthusiast"
  | "social-butterfly"
  | "practical-pragmatist"
  | "indulgent-treat";

export interface Answer {
  text: string;
  icon: string;
  personality: Personality;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export interface PersonalityResult {
  id: Personality;
  name: string;
  coffee: string;
  tagline: string;
  description: string;
}

export const questions: Question[] = [
  {
    question: "Pick a superpower",
    answers: [
      { text: "Super strength", icon: "💪", personality: "bold-adventurer" },
      { text: "Invisibility", icon: "👻", personality: "cozy-classic" },
      { text: "Mind reading", icon: "🧠", personality: "social-butterfly" },
      { text: "Time travel", icon: "⏰", personality: "practical-pragmatist" },
      { text: "Flight", icon: "🦅", personality: "sweet-enthusiast" },
      { text: "Shapeshifting", icon: "🎭", personality: "indulgent-treat" },
    ],
  },
  {
    question: "Your ideal weekend morning",
    answers: [
      { text: "Crack-of-dawn adventure", icon: "🌄", personality: "bold-adventurer" },
      { text: "Sleep in, cozy blankets", icon: "🛏️", personality: "cozy-classic" },
      { text: "Brunch with the whole crew", icon: "👯", personality: "social-butterfly" },
      { text: "Whatever gets me moving efficiently", icon: "📋", personality: "practical-pragmatist" },
      { text: "Pancakes and cartoons", icon: "🥞", personality: "sweet-enthusiast" },
      { text: "Full breakfast spread, no rush", icon: "🍳", personality: "indulgent-treat" },
    ],
  },
  {
    question: "Pick a Netflix vibe",
    answers: [
      { text: "Intense thriller", icon: "🔪", personality: "bold-adventurer" },
      { text: "Comfort rewatch", icon: "📺", personality: "cozy-classic" },
      { text: "Reality TV with friends", icon: "🎬", personality: "social-butterfly" },
      { text: "Documentary, learn something useful", icon: "🎓", personality: "practical-pragmatist" },
      { text: "Animated or rom-com", icon: "💕", personality: "sweet-enthusiast" },
      { text: "Prestige drama with snacks", icon: "🍿", personality: "indulgent-treat" },
    ],
  },
  {
    question: "You find $100 on the ground. You:",
    answers: [
      { text: "Treat myself to something wild", icon: "🎉", personality: "bold-adventurer" },
      { text: "Save it for a rainy day", icon: "🌧️", personality: "cozy-classic" },
      { text: "Dinner's on me tonight!", icon: "🍽️", personality: "social-butterfly" },
      { text: "Finally buy that thing I needed", icon: "✅", personality: "practical-pragmatist" },
      { text: "Candy shopping spree", icon: "🍬", personality: "sweet-enthusiast" },
      { text: "Spa day, no regrets", icon: "💆", personality: "indulgent-treat" },
    ],
  },
  {
    question: "Pick a travel style",
    answers: [
      { text: "Backpacking, no itinerary", icon: "🎒", personality: "bold-adventurer" },
      { text: "Cabin in the woods", icon: "🏡", personality: "cozy-classic" },
      { text: "Group trip, the more the merrier", icon: "🚌", personality: "social-butterfly" },
      { text: "Efficient city trip, hit the highlights", icon: "🗺️", personality: "practical-pragmatist" },
      { text: "Theme park vacation", icon: "🎢", personality: "sweet-enthusiast" },
      { text: "All-inclusive resort", icon: "🏖️", personality: "indulgent-treat" },
    ],
  },
  {
    question: "Your phone battery is at 5%. You:",
    answers: [
      { text: "Live dangerously, keep scrolling", icon: "😈", personality: "bold-adventurer" },
      { text: "Already have a charger nearby", icon: "🔌", personality: "cozy-classic" },
      { text: "Text everyone 'dying brb'", icon: "📱", personality: "social-butterfly" },
      { text: "Immediately find an outlet", icon: "⚡", personality: "practical-pragmatist" },
      { text: "Panic slightly", icon: "😰", personality: "sweet-enthusiast" },
      { text: "Eh, I'll deal with it later", icon: "🤷", personality: "indulgent-treat" },
    ],
  },
];

export const personalityResults: PersonalityResult[] = [
  {
    id: "bold-adventurer",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    description: "You don't do anything halfway. When life offers you a challenge, you down it like a shot of espresso and ask for another.",
  },
  {
    id: "cozy-classic",
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    description: "You appreciate the simple pleasures. A good book, a warm blanket, and a reliable cup of coffee that feels like home.",
  },
  {
    id: "sweet-enthusiast",
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    description: "You believe coffee should be a treat, not a chore. Why suffer through bitterness when you can have something delightful?",
  },
  {
    id: "social-butterfly",
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    description: "For you, coffee is about connection. The drink is just an excuse to gather, chat, and make memories with your people.",
  },
  {
    id: "practical-pragmatist",
    name: "Practical Pragmatist",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    description: "You've got things to do and coffee is fuel. No fuss, no frills, just caffeine that gets the job done efficiently.",
  },
  {
    id: "indulgent-treat",
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    description: "Life is meant to be savored. You've mastered the art of treating yourself, and your coffee order reflects that philosophy.",
  },
];

export function calculateResult(answers: Personality[]): PersonalityResult {
  const counts: Record<Personality, number> = {
    "bold-adventurer": 0,
    "cozy-classic": 0,
    "sweet-enthusiast": 0,
    "social-butterfly": 0,
    "practical-pragmatist": 0,
    "indulgent-treat": 0,
  };

  answers.forEach((answer) => {
    counts[answer]++;
  });

  let maxCount = 0;
  let winningPersonality: Personality = "bold-adventurer";

  for (const [personality, count] of Object.entries(counts)) {
    if (count > maxCount) {
      maxCount = count;
      winningPersonality = personality as Personality;
    }
  }

  return personalityResults.find((p) => p.id === winningPersonality)!;
}
