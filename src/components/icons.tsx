import {
  Signpost, Printer, Building2, Layers, Zap, Presentation, Truck, Wrench, Sparkles,
  type LucideProps,
} from "lucide-react";

const SERVICE_ICONS: Record<string, React.ComponentType<LucideProps>> = {
  signage: Signpost,
  printer: Printer,
  building: Building2,
  layers: Layers,
  laser: Zap,
  display: Presentation,
  truck: Truck,
  wrench: Wrench,
};
export const SERVICE_ICON_OPTIONS = Object.keys(SERVICE_ICONS);

export function ServiceIcon({ name, ...p }: { name: string } & LucideProps) {
  const I = SERVICE_ICONS[name] ?? Sparkles;
  return <I {...p} />;
}

type S = { className?: string };
export const WhatsAppIcon = ({ className }: S) => (
  <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden>
    <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.62c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.6 4.77 10.6 10.63 0 5.86-4.74 10.62-10.6 10.62Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.3.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.82.67.76.24 1.46.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.51-.08-.14-.29-.22-.61-.38Z" />
  </svg>
);
export const FacebookIcon = ({ className }: S) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4Z" /></svg>
);
export const InstagramIcon = ({ className }: S) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
);
export const LinkedinIcon = ({ className }: S) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" /></svg>
);
export const TiktokIcon = ({ className }: S) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden><path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.2c-1.5.1-2.8-.4-4-1.2v6.3c0 4.2-4.5 6.8-8 4.6-2.4-1.5-3.2-4.8-1.6-7.2 1.1-1.8 3.2-2.7 5.3-2.4v3.3c-.4-.1-.8-.2-1.2-.1-1.4.2-2.2 1.6-1.6 2.9.6 1.3 2.4 1.6 3.4.6.4-.4.6-1 .6-1.6V3h3.1Z" /></svg>
);
export const YoutubeIcon = ({ className }: S) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12c0 1.3.1 2.5.4 3.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.3.4-2.5.4-3.8s-.1-2.5-.4-3.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z" /></svg>
);
