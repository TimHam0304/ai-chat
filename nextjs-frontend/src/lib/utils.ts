import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const randomAnswers = [
  "Thinking really hard... 🧠",
  "Grabbing coffee and validating input... ☕",
  "Running on the cloud hamster wheel... 🐹",
  "Consulting with the name gods... 🔮",
  "Just a sec, sending bits... 💾",
];

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getRandomAnswer(): string {
  const random =
    randomAnswers[Math.floor(Math.random() * randomAnswers.length)];
  return random;
}
