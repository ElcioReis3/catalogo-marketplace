import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
import type { CartItem } from "@/types";
import { CONFIG } from "./data";

export const fmt = (n: number): string =>
  `${CONFIG.CURRENCY_SYMBOL} ${n.toFixed(2).replace(".", ",")}`;

export const calcDiscount = (original: number, current: number): number =>
  Math.round(((original - current) / original) * 100);

export const cartCount = (cart: CartItem[]): number =>
  cart.reduce((sum, item) => sum + item.qty, 0);

export const cartTotal = (cart: CartItem[]): number =>
  cart.reduce((sum, item) => sum + item.price * item.qty, 0);

export const buildWhatsAppMessage = (cart: CartItem[]): string => {
  let msg = `🛒 *Pedido - ${CONFIG.STORE_NAME}*\n\n`;
  cart.forEach((i) => {
    msg += `• ${i.qty}x ${i.name} — ${fmt(i.price * i.qty)}\n`;
  });
  msg += `\n💰 *Total: ${fmt(cartTotal(cart))}*`;
  return encodeURIComponent(msg);
};

export const storage = {
  get: <T>(key: string, fallback: T): T => {
    if (typeof window === "undefined") return fallback;
    try {
      const v = localStorage.getItem(key);
      return v ? (JSON.parse(v) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set: <T>(key: string, value: T): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // silently fail
    }
  },
};
