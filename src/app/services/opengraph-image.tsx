import { shareImage } from "@/lib/share-image";

export const alt = "Websites, platforms, stores and AI features";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return shareImage(alt);
}
