import { getAllBlogPosts } from './blog';
import { getPublications } from './publications';
import { getAllStudentProjects } from './studentProjects';
import { getVisibleTalks } from './talks';
import projects from '../data/projects.json';

export type UpdateKind = 'Publication' | 'Blog' | 'Talk' | 'Project' | 'Student project';
export interface RecentUpdate { kind: UpdateKind; title: string; date: string; dateLabel: string; path: string; sortKey: string; image: string; }
interface Candidate { kind: UpdateKind; title: string; date: string; path: string; image?: string; }

// Retain the original precision: a year is never displayed as a fabricated day.
export function normalizeUpdateDate(input: string): { sortKey: string; label: string } | null {
  const value = input.trim();
  const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(value);
  if (!m || Number(m[1]) < 1900) return null;
  const [, year, month, day] = m;
  if (!month) return { sortKey: `${year}-00-00`, label: year };
  const iso = `${year}-${month}-${day || '01'}`;
  const stamp = new Date(`${iso}T00:00:00Z`);
  if (!Number.isFinite(stamp.getTime()) || stamp.toISOString().slice(0, 10) !== iso) return null;
  const format: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', timeZone: 'UTC' };
  if (day) format.day = 'numeric';
  return { sortKey: day ? iso : `${year}-${month}-00`, label: new Intl.DateTimeFormat('en-GB', format).format(stamp) };
}

const fallbackFiles: Record<UpdateKind, string> = {
  'Publication':'publication.svg', 'Blog':'blog.svg', 'Talk':'talk.svg',
  'Project':'project.svg', 'Student project':'student-project.svg',
};
export function updateFallback(kind: UpdateKind): string {
  return `${import.meta.env.BASE_URL}images/updates/${fallbackFiles[kind]}`;
}
function validImage(value?: string): string {
  const image = typeof value === 'string' ? value.trim() : '';
  return /^(https?:\/\/|\/(?!\/)|data:image\/)/i.test(image) ? image : '';
}

export function rankRecentUpdates(candidates: Candidate[], limit = 5): RecentUpdate[] {
  return candidates.flatMap(item => {
    const date = normalizeUpdateDate(String(item.date ?? ''));
    return date && typeof item.title === 'string' && item.title.trim() ? [{ ...item, sortKey: date.sortKey, dateLabel: date.label, image: validImage(item.image) || updateFallback(item.kind) }] : [];
  }).sort((a, b) => b.sortKey.localeCompare(a.sortKey) || a.kind.localeCompare(b.kind) || a.title.localeCompare(b.title)).slice(0, limit);
}

export function getRecentUpdates(limit = 5): RecentUpdate[] {
  const datedProjects = projects as Array<{ title: string; date?: string; publishedAt?: string; status?: string; image?: string }>;
  return rankRecentUpdates([
    ...getAllBlogPosts().filter(p => p.status === 'published').map(p => ({ kind: 'Blog' as const, title: p.title, date: p.date, path: `/blog/${p.slug}`, image: p.cover })),
    ...getVisibleTalks().filter(t => t.status === 'published').map(t => ({ kind: 'Talk' as const, title: t.title, date: t.date, path: `/talks/${t.slug}`, image: t.cover })),
    ...getPublications().map(p => ({ kind: 'Publication' as const, title: p.title, date: normalizeUpdateDate(p.publishedAt || '') ? p.publishedAt : String(p.year), path: '/publications', image: p.cover })),
    ...getAllStudentProjects().filter(p => p.status === 'published').map(p => ({ kind: 'Student project' as const, title: p.title, date: p.date, path: `/student-projects/${p.slug}`, image: p.cover })),
    ...datedProjects.filter(p => !p.status || p.status === 'published').map(p => ({ kind: 'Project' as const, title: p.title, date: p.publishedAt || p.date || '', path: '/projects', image: p.image })),
  ], limit);
}
