import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Vietnamese-style number formatting (uses "." as thousands separator).
 * Example: 1402 -> "1.402".
 */
export function formatViNumber(value: number): string {
  return new Intl.NumberFormat("vi-VN").format(value);
}
