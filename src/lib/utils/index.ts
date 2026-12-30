export { cn } from './cn';

export function formatPhoneNumber(phone: string): string {
  return phone.replace(/\s/g, '');
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
