import { merchShareAlt, merchShareSize, renderMerchShareImage } from "@/lib/merch-share-image";

export const runtime = "edge";
export const alt = merchShareAlt;
export const size = merchShareSize;
export const contentType = "image/png";

export default function Image() {
  return renderMerchShareImage();
}
