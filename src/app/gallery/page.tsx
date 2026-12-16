import { pageMetadata } from '@/lib/seo';
import Image from 'next/image'; import PageShell from '@/components/PageShell'; import {galleryImages} from '@/lib/site';
export const metadata = pageMetadata({
  title: 'Photo Gallery',
  description: "Photos of WDF's work with women, families and communities in Sri Lanka: society meetings, home gardens, livelihood training, awareness campaigns and community events.",
  path: '/gallery',
});
export default function GalleryPage(){return <PageShell label="GALLERY" image={{src:"/images/wdf-img-7.jpeg",alt:"Women sharing a performance at a community event"}} title={<>People, place and <em>purpose.</em></>}><div className="gallery">{galleryImages.map(([src,alt],i)=><div key={src} className={`gallery-item g${i+1}`}><Image src={src} alt={alt} fill sizes="(max-width: 600px) 50vw, 60vw"/></div>)}</div></PageShell>}
