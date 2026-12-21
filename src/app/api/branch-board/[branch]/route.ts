import { readFile, readdir } from 'node:fs/promises';
import { join, extname } from 'node:path';

export const dynamic = 'force-dynamic';

function normalize(value: string) {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const above = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return row[b.length];
}

export async function GET(_request: Request, { params }: { params: Promise<{ branch: string }> }) {
  const { branch } = await params;
  const directory = join(process.cwd(), 'src/data/images/branches/board');
  const files = (await readdir(directory)).filter((file) => /\.(jpe?g|png|webp)$/i.test(file));
  const target = normalize(decodeURIComponent(branch));
  const ranked = files.map((file) => {
    const candidate = normalize(file.replace(/\.[^.]+$/, ''));
    return { file, score: 1 - distance(target, candidate) / Math.max(target.length, candidate.length, 1) };
  }).sort((a, b) => b.score - a.score);
  const match = ranked[0];
  if (!match || match.score < 0.72) return new Response('Branch sign not found', { status: 404 });
  const image = await readFile(join(directory, match.file));
  const type = extname(match.file).toLowerCase() === '.png' ? 'image/png' : extname(match.file).toLowerCase() === '.webp' ? 'image/webp' : 'image/jpeg';
  return new Response(image, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=3600' } });
}
