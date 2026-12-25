import { shareImage } from "@/lib/share-image";

export const alt = "Bilal Ahmed, full-stack developer and founder of KSTTS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return shareImage("I build software for the way businesses work.", alt);
}
