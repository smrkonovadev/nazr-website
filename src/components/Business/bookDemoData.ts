// Fields, options and rules of the Book a Demo form (/business). The form (mobile and desktop) and
// /api/business-demo both use these, so they can't ask for different things.

import { validateContact, validateName } from "@/lib/validateContact";

export const ORG_TYPES: readonly string[] = [
  "Colleges & Universities",
  "Corporates & Offices",
  "Hotels, Hostels & Resorts",
  "Bars, Clubs & Restaurants",
  "Events, Festivals & Concerts",
  "Gyms & Fitness Studios",
  "Brands, Clubs & Communities",
  "Something else",
];

export const PEOPLE_RANGES: readonly string[] = [
  "Under 100",
  "100 – 500",
  "500 – 2,000",
  "2,000 – 10,000",
  "10,000+",
];

export const TIMEFRAMES: readonly string[] = [
  "Immediately",
  "Within 1 month",
  "Within 3 months",
  "Next semester / quarter",
  "Just exploring",
];

export const INTEREST_OPTIONS = [
  { label: "Safety Products", mobileLabel: "Safety Products" },
  { label: "The NAZR App", mobileLabel: "The NAZR App" },
  { label: "Partner Dashboard", mobileLabel: "Partner Dashboard" },
  { label: "Safety Programmes", mobileLabel: "Programmes" },
  { label: "Workshops and Sessions", mobileLabel: "Workshops" },
  { label: "Not sure yet", mobileLabel: "Not sure yet" },
] as const;

export const MAX_FIELD = 200;
export const MAX_NOTES = 2000;

export type BookDemoDetails = {
  name: string;
  email: string;
  phone: string;
  orgName: string;
  orgType: string;
  city: string;
  peopleCount: string;
  timeframe: string;
};

export type BookDemoProblem = { field: keyof BookDemoDetails; message: string };

/** Checks trimmed values in the order the form shows them. Returns the first problem, or null. */
export function validateBookDemo(d: BookDemoDetails): BookDemoProblem | null {
  const nameError = validateName(d.name);
  if (nameError) return { field: "name", message: nameError };

  if (!d.email.includes("@") || validateContact(d.email)) {
    return { field: "email", message: "Please enter a valid work email address." };
  }

  // validateContact also accepts emails, which don't belong in the phone field.
  if (!d.phone) return { field: "phone", message: "Please enter your phone number." };
  const phoneError = d.phone.includes("@") ? "Please enter a valid phone number." : validateContact(d.phone);
  if (phoneError) return { field: "phone", message: phoneError };

  if (!d.orgName) return { field: "orgName", message: "Please enter your organisation's name." };
  if (!ORG_TYPES.includes(d.orgType)) return { field: "orgType", message: "Please select your organisation type." };
  if (!d.city) return { field: "city", message: "Please enter your city." };

  if (d.peopleCount && !PEOPLE_RANGES.includes(d.peopleCount)) {
    return { field: "peopleCount", message: "Please select a range from the list." };
  }
  if (d.timeframe && !TIMEFRAMES.includes(d.timeframe)) {
    return { field: "timeframe", message: "Please select a timeframe from the list." };
  }
  return null;
}
