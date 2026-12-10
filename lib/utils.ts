import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Join class names, letting later Tailwind classes override earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** "Dec 09, 2026" (in the given language). */
export function formatDate(date: string, lang = "en-US") {
  return new Date(date).toLocaleString(lang, { month: "short", day: "2-digit", year: "numeric" });
}

/** Initials for an avatar: "Sarah Khan" → "SK" (at most two letters). */
export function getAvatar(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}
