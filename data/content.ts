export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Booking", href: "/booking" },
  { label: "Contact", href: "/contact" },
] as const;

export const business = {
  name: "Lens & Light Studio",
  owner: "Efosa Igbinedion",
  location: "Ihama Road, Benin City, Nigeria",
  phone: "09021385970",
  whatsappUrl: "https://wa.me/2349021385970",
  email: "lensandlightstudio33@gmail.com",
  hours: "Monday to Saturday, 9am to 6pm. Closed Sundays.",
} as const;

export const services = ["Portraits", "Studio", "Outdoor", "Events", "Pre-wedding"] as const;

export const quizQuestions = [
  "What are you celebrating or planning?",
  "Where would you like the shoot to happen?",
  "How many people are involved?",
  "When are you hoping to shoot?",
] as const;

export const faqs = [
  {
    question: "How do I get a quote?",
    answer: "Efosa will contact you to agree your date and quote.",
  },
] as const;
