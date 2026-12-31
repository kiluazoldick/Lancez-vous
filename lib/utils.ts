import { twMerge } from "tailwind-merge";

type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Record<string, boolean | null | undefined>
  | ClassValue[];

function clsx(inputs: ClassValue[]): string {
  return inputs
    .flatMap((input) => {
      if (typeof input === "string" || typeof input === "number") {
        return String(input);
      }

      if (Array.isArray(input)) {
        return clsx(input);
      }

      if (input && typeof input === "object") {
        return Object.entries(input)
          .filter(([, value]) => Boolean(value))
          .map(([key]) => key);
      }

      return [];
    })
    .filter(Boolean)
    .join(" ");
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
