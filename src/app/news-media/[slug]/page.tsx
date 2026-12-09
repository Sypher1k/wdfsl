import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableText } from 'next-sanity';
import PageShell from '@/components/PageShell';
import Arrow from '@/components/Arrow';
import { getNewsArticle, getNewsArticles } from '@/lib/news';
import { urlForImage } from '@/sanity/image';

export const revalidate=60;

type Props={params:Promise<{slug:string}>};

export async function generateStaticParams(){
 const articles=await getNewsArticles();
 return articles.map(article=>({slug:article.slug}));
}

export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params; const article=await getNewsArticle(slug);
 if(!article) return {title:'News & Media'};
 return {title:article.title,description:article.excerpt,openGraph:{title:article.title,description:article.excerpt,type:'article'}};
}

function formatDate(value?:string){return value?new Intl.DateTimeFormat('en-LK',{day:'2-digit',month:'long',year:'numeric'}).format(new Date(value)):''}

type ArticleImage = { asset?: { _ref: string }; alt?: string; caption?: string };

function ArticleBodyImage({ value }: { value: ArticleImage }) {
 if (!value.asset) return null;
 const src = urlForImage(value).width(1400).auto('format').url();
 return <figure className="article-content-image"><Image src={src} alt={value.alt || value.caption || ''} width={1400} height={900} sizes="(max-width: 800px) 100vw, 760px"/>{value.caption && <figcaption>{value.caption}</figcaption>}</figure>;
}

export default async function NewsArticlePage({params}:Props){
 const {slug}=await params; const article=await getNewsArticle(slug); if(!article) notFound();
 const image=article.mainImage?.asset?urlForImage(article.mainImage).width(1800).height(1100).fit('crop').url():null;
 return <PageShell label={`${article.category||'NEWS'}${article.publishedAt?` · ${formatDate(article.publishedAt)}`:''}`} image={{src:image||'/images/wdf-img-1.jpeg',alt:article.mainImage?.alt||article.title}} title={<>{article.title}</>}>
   <article className="article-page">
     <div className="article-layout"><aside><Link className="text-link" href="/news-media"><Arrow/> Back to News &amp; Media</Link>{article.author&&<p><strong>By</strong><br/>{article.author}</p>}</aside><div className="article-content">{article.excerpt&&<p className="article-lead">{article.excerpt}</p>}{article.body&&<PortableText value={article.body} components={{ types: { image: ArticleBodyImage } }}/>}</div></div>
   </article>
 </PageShell>
}
