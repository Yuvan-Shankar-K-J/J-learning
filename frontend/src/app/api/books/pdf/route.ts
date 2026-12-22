import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Primary locations for reference books (Render production & local development)
const CANDIDATE_DIRS = [
  path.join(process.cwd(), 'public/books'),
  path.join(process.cwd(), 'frontend/public/books'),
  path.resolve(process.cwd(), '../public/books'),
  path.resolve(process.cwd(), '../frontend/public/books'),
];

const BOOK_MAP: Record<string, string[]> = {
  'genki-1': ['Genki - Elementary Japanese I_text.pdf'],
  'jfz-1': ['Japanese_from_zero_1.pdf'],
  'jfz-2': ['Japanese_From_Zero_2.pdf'],
  'jfz-3': ['Japanese_From_Zero_3.pdf'],
  'jfz-4': ['Japanese_From_Zero_4.pdf'],
  'jfz-5': ['Japanese_From_Zero_5.pdf'],
  'basic-kanji-1': ['Basic Kanji Book 1.pdf'],
  'core-2000': ['Japanese_CORE2000.pdf'],
  'jlpt-n5-vocab': ['Vocabulary_of_JLPT_N5.pdf'],
  'n5-grammar-drills': ['ebook-luyen-thi-ngu-phap-n5.pdf'],
  'how-to-start-cheat-sheet': ['cheat sheet how to start.pdf'],
  'verb-worksheet': ['verb work sheet.pdf'],
  'summer-workbook': ['summer wrok book.pdf'],
  'irodori-grammar': ['irodori/Grammar_all.pdf', 'Grammar_all.pdf', 'irodori.jpf.go.jp:en:resources/Grammar_all.pdf'],
  'irodori-kanji': ['irodori/Kanji_all.pdf', 'Kanji_all.pdf', 'irodori.jpf.go.jp:en:resources/Kanji_all.pdf'],
  'irodori-kana': ['irodori/Kana_all.pdf', 'Kana_all.pdf', 'irodori.jpf.go.jp:en:resources/Kana_all.pdf'],
  'irodori-tips-1': ['irodori/TIPS_Part1.pdf', 'irodori.jpf.go.jp:en:resources/TIPS_all.pdf'],
  'irodori-tips-2': ['irodori/TIPS_Part2.pdf'],
  'irodori-tips': ['irodori/TIPS_Part1.pdf', 'irodori.jpf.go.jp:en:resources/TIPS_all.pdf'],
  'hiragana-chart': ['full-hiragana-chart.webp'],
  'katakana-chart': ['katakana-chart.png'],
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const customFile = searchParams.get('file');
  const isDownload = searchParams.get('download') === 'true';

  const candidates: string[] = [];
  if (customFile) {
    candidates.push(customFile.replace(/\.\./g, ''));
  }
  if (id && BOOK_MAP[id]) {
    for (const f of BOOK_MAP[id]) {
      candidates.push(f.replace(/\.\./g, ''));
    }
  }

  if (candidates.length === 0) {
    return new NextResponse('Book not specified or not found', { status: 404 });
  }

  let filePath: string | null = null;
  for (const rel of candidates) {
    for (const dir of CANDIDATE_DIRS) {
      const candidatePath = path.join(/*turbopackIgnore: true*/ dir, rel);
      if (fs.existsSync(/*turbopackIgnore: true*/ candidatePath)) {
        filePath = candidatePath;
        break;
      }
    }
    if (filePath) break;
  }

  if (!filePath || !fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
    return new NextResponse(`Book file not found: ${candidates[0]}`, { status: 404 });
  }

  const stat = fs.statSync(/*turbopackIgnore: true*/ filePath);
  const fileSize = stat.size;
  const filename = path.basename(filePath);
  const isPdf = filename.toLowerCase().endsWith('.pdf');
  const isWebp = filename.toLowerCase().endsWith('.webp');
  const isPng = filename.toLowerCase().endsWith('.png');

  let contentType = 'application/pdf';
  if (isWebp) contentType = 'image/webp';
  if (isPng) contentType = 'image/png';

  const disposition = isDownload ? 'attachment' : 'inline';

  // Handle HTTP Range Requests for smooth streaming and page jumping in browsers
  const range = request.headers.get('range');

  if (range && isPdf) {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    if (start >= fileSize || end >= fileSize) {
      return new NextResponse('Requested range not satisfiable', {
        status: 416,
        headers: { 'Content-Range': `bytes */${fileSize}` },
      });
    }

    const chunksize = end - start + 1;
    const stream = fs.createReadStream(/*turbopackIgnore: true*/ filePath, { start, end });

    // Node ReadableStream to web ReadableStream
    const webStream = new ReadableStream({
      start(controller) {
        stream.on('data', (chunk) => controller.enqueue(chunk));
        stream.on('end', () => controller.close());
        stream.on('error', (err) => controller.error(err));
      },
    });

    return new NextResponse(webStream as any, {
      status: 206,
      headers: {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize.toString(),
        'Content-Type': contentType,
        'Content-Disposition': `${disposition}; filename="${encodeURIComponent(filename)}"`,
      },
    });
  }

  // Full file stream
  const stream = fs.createReadStream(/*turbopackIgnore: true*/ filePath);
  const webStream = new ReadableStream({
    start(controller) {
      stream.on('data', (chunk) => controller.enqueue(chunk));
      stream.on('end', () => controller.close());
      stream.on('error', (err) => controller.error(err));
    },
  });

  return new NextResponse(webStream as any, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Content-Length': fileSize.toString(),
      'Accept-Ranges': 'bytes',
      'Content-Disposition': `${disposition}; filename="${encodeURIComponent(filename)}"`,
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
