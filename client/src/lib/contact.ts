import { EMAIL } from '@/content/site';
import type { ContactForm } from '@shared/schema';

export function openContactEmail(data: ContactForm): void {
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Company: ${data.company}`,
    `Service: ${data.service}`,
    '',
    data.message,
  ].join('\n');

  const subject = `Website enquiry from ${data.name}`;
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
