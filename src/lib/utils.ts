import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { businessInfo } from "@/config/businessInfo";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generate a WhatsApp order URL with a pre-filled message
 * @param itemName - The name of the menu item
 * @param itemPrice - The price of the item
 */
export function generateWhatsAppOrderUrl(
  itemName: string,
  itemPrice: number
): string {
  const message = encodeURIComponent(
    `Hello! I'd like to order *${itemName}* (Rs. ${itemPrice}) from Karachi Biryani & Fast Food.\n\nMy address: [Your address here]\n\nPlease confirm availability and delivery time.`
  );
  return `https://wa.me/${businessInfo.contact.whatsapp}?text=${message}`;
}

/**
 * Generate a WhatsApp catering inquiry URL
 * @param eventType - Type of event
 * @param guestCount - Number of guests
 */
export function generateCateringWhatsAppUrl(
  eventType: string,
  guestCount: number
): string {
  const message = encodeURIComponent(
    `Hello! I'd like to inquire about catering services for a *${eventType}*.\n\nGuest Count: ${guestCount}\nDate: [Your event date]\nLocation: [Your venue]\n\nPlease share package details and pricing.`
  );
  return `https://wa.me/${businessInfo.contact.whatsapp}?text=${message}`;
}

/**
 * Format number with K/M suffixes
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
  return num.toString();
}

/**
 * Format price in Pakistani Rupees
 */
export function formatPrice(price: number): string {
  return `Rs. ${price.toLocaleString("en-PK")}`;
}
