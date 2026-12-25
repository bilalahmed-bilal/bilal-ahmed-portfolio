import { shareImage } from "@/lib/share-image";

export const alt = "Bilal Ahmed, Full-Stack Developer & SaaS Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return shareImage("Full-Stack Developer & SaaS Builder", "Bilal Ahmed, founder of KSTTS");
}
