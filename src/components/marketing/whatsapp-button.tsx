import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const defaultText = "Namaste, mujhe Agro Calling CRM ka demo dekhna hai.";

/** WhatsApp link when a number is configured; otherwise falls back to the contact form. */
export function WhatsAppButton({ label = "WhatsApp pe baat karein", text = defaultText, className = "b-btn b-btn-primary" }: { label?: string; text?: string; className?: string }) {
  if (!siteConfig.whatsappNumber) return <Link className={className} href="/contact?offer=walkthrough">Demo ke liye contact karein</Link>;
  return <a className={className} href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" data-no-translate>
    <MessageCircle size={18} aria-hidden="true" /> {label}
  </a>;
}

/** Round floating WhatsApp button for the India pages. Renders nothing without a configured number. */
export function WhatsAppFloat({ text = defaultText }: { text?: string }) {
  if (!siteConfig.whatsappNumber) return null;
  return <a className="b-wa-float" href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
    <MessageCircle size={26} aria-hidden="true" />
  </a>;
}
