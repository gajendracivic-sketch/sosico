import Image from "next/image";
import { media, type MediaKey } from "@/lib/media";

type Props = {
  name: MediaKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
};

/** Fill-mode photo from the media registry. Parent must be positioned with a size. */
export default function Photo({ name, className = "", sizes = "100vw", priority, imgClassName = "" }: Props) {
  const m = media[name];
  // Callers may pass `absolute inset-0`; otherwise the wrapper is the positioned parent for `fill`.
  const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative ";
  return (
    <div className={`${pos}overflow-hidden bg-navy-2 ${className}`}>
      <Image src={m.src} alt={m.alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
    </div>
  );
}
