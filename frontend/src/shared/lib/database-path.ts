import fs from 'fs';
import path from 'path';

/**
 * Returns the absolute path to a file inside the root database/ directory.
 * Ensures that both Next.js server actions / API routes and backend services
 * always read from the central database folder.
 */
export function getDatabaseFilePath(filename: string): string {
  const candidates = [
    path.resolve(process.cwd(), '../database', filename),
    path.resolve(process.cwd(), 'database', filename),
    path.resolve(process.cwd(), '../../database', filename),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(/*turbopackIgnore: true*/ candidate)) {
      return candidate;
    }
  }

  return candidates[0];
}

export function readDatabaseJson<T>(filename: string, fallback: T): T {
  try {
    const fullPath = getDatabaseFilePath(filename);
    if (fs.existsSync(/*turbopackIgnore: true*/ fullPath)) {
      const content = fs.readFileSync(/*turbopackIgnore: true*/ fullPath, 'utf-8');
      return JSON.parse(content) as T;
    }
  } catch (err) {
    console.error(`Failed to read database file "${filename}":`, err);
  }
  return fallback;
}
