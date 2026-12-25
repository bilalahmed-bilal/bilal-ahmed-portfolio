import { shareImage } from "@/lib/share-image";

export const alt = "Tell me about your project";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return shareImage(alt);
}
