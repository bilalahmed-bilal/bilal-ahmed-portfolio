import { shareImage } from "@/lib/share-image";

export const alt = "How a project runs, step by step";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return shareImage(alt);
}
