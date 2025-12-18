import { LearningItem, NumberConfig } from "../types";

export const NUMBER_CONFIGS: Record<number, NumberConfig> = {
  1: { value: 1, word: "One", color: "text-blue-500", path: "M 140 50 L 140 350" }, // Simple vertical line
  2: { value: 2, word: "Two", color: "text-green-500", path: "M 80 100 C 80 50 200 50 200 150 C 200 250 80 350 80 350 L 220 350" },
  3: { value: 3, word: "Three", color: "text-red-500", path: "M 80 80 C 200 50 200 200 120 200 C 200 200 200 350 80 320" },
  4: { value: 4, word: "Four", color: "text-orange-500", path: "M 180 350 L 180 50 L 60 250 L 220 250" },
  5: { value: 5, word: "Five", color: "text-purple-500", path: "M 200 80 L 80 80 L 80 180 C 220 180 220 320 80 320" },
  6: { value: 6, word: "Six", color: "text-pink-500", path: "M 180 80 C 40 180 40 350 150 350 C 240 350 240 220 150 220 C 100 220 100 300 120 340" },
  7: { value: 7, word: "Seven", color: "text-teal-500", path: "M 60 80 L 220 80 L 100 350" },
  8: { value: 8, word: "Eight", color: "text-indigo-500", path: "M 140 200 C 60 200 60 80 140 80 C 220 80 220 200 140 200 C 60 200 60 350 140 350 C 220 350 220 200 140 200" },
  9: { value: 9, word: "Nine", color: "text-yellow-600", path: "M 140 200 C 220 200 220 80 140 80 C 60 80 60 200 140 200 L 140 350" },
  10: { value: 10, word: "Ten", color: "text-cyan-600", path: "M 80 80 L 80 350 M 160 215 C 160 80 240 80 240 215 C 240 350 160 350 160 215" }, // 1 and 0 combined simplified
};

export const ITEMS: LearningItem[] = [
  { id: 'apple', name: 'Apple', plural: 'Apples', emoji: '🍎', color: 'bg-red-100 border-red-400', textColor: 'text-red-600' },
  { id: 'car', name: 'Car', plural: 'Cars', emoji: '🚗', color: 'bg-blue-100 border-blue-400', textColor: 'text-blue-600' },
  { id: 'bear', name: 'Bear', plural: 'Bears', emoji: '🧸', color: 'bg-amber-100 border-amber-400', textColor: 'text-amber-800' },
  { id: 'cookie', name: 'Cookie', plural: 'Cookies', emoji: '🍪', color: 'bg-orange-100 border-orange-400', textColor: 'text-orange-800' },
  { id: 'star', name: 'Star', plural: 'Stars', emoji: '⭐', color: 'bg-yellow-100 border-yellow-400', textColor: 'text-yellow-600' },
  { id: 'cat', name: 'Cat', plural: 'Cats', emoji: '🐱', color: 'bg-gray-100 border-gray-400', textColor: 'text-gray-600' },
];
