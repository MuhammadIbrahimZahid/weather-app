import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function formatTemperature(temp: number): string {
  return `${Math.round(temp)}°C`;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
