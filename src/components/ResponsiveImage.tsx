import Image from 'next/image';
import type { StaticImageData } from 'next/image';

export default function ResponsiveImage({ src, alt, className }: { src: string | StaticImageData; alt: string; className?: string }) {
  return <Image src={src} alt={alt} fill sizes="(max-width: 900px) 100vw, 50vw" className={className} />;
}
