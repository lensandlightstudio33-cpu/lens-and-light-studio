import { business } from "@/data/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <strong>{business.name}</strong>
      <span>{business.location}</span>
      <span>{business.hours}</span>
    </footer>
  );
}
