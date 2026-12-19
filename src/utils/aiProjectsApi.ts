import type { Language } from '../types/curriculum';
import type { SavedAiProject } from '../types/aiLesson';

const LOCAL_CACHE_KEY = 'darsplay_ai_projects_cache_v1';

function readLocalCache(): SavedAiProject[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalCache(projects: SavedAiProject[]): void {
  try {
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(projects.slice(0, 100)));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchAiProjects(filters?: {
  grade?: string;
  subject?: string;
  q?: string;
}): Promise<SavedAiProject[]> {
  const params = new URLSearchParams();
  if (filters?.grade) params.set('grade', filters.grade);
  if (filters?.subject) params.set('subject', filters.subject);
  if (filters?.q) params.set('q', filters.q);

  const query = params.toString();
  const res = await fetch(`/api/ai-projects${query ? `?${query}` : ''}`);
  if (!res.ok) {
    throw new Error('Failed to load saved projects.');
  }
  const data = (await res.json()) as { projects?: SavedAiProject[] };
  const serverProjects = Array.isArray(data.projects) ? data.projects : [];
  if (!query) {
    writeLocalCache(serverProjects);
  }
  return serverProjects;
}

export async function fetchAiProjectById(id: string): Promise<SavedAiProject> {
  const res = await fetch(`/api/ai-projects/${encodeURIComponent(id)}`);
  if (!res.ok) {
    const cached = readLocalCache().find((p) => p.id === id);
    if (cached) return cached;
    throw new Error('Project not found.');
  }
  const data = (await res.json()) as { project: SavedAiProject };
  return data.project;
}

export async function recordAiProjectUse(id: string): Promise<SavedAiProject | null> {
  try {
    const res = await fetch(`/api/ai-projects/${encodeURIComponent(id)}/use`, {
      method: 'POST',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { project: SavedAiProject };
    return data.project;
  } catch {
    return null;
  }
}

export interface GenerateLessonPayload {
  grade: number;
  subject: string;
  topic: string;
  description: string;
  authorName: string;
  language: Language;
  pdfFileName: string;
  pdfBase64: string;
}

export async function generateAiLessonProject(
  payload: GenerateLessonPayload
): Promise<SavedAiProject> {
  const res = await fetch('/api/ai-assistant/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as {
    project?: SavedAiProject;
    error?: string;
  };

  if (!res.ok || !data.project) {
    throw new Error(data.error || 'AI generation failed.');
  }

  const cached = readLocalCache().filter((p) => p.id !== data.project!.id);
  writeLocalCache([data.project, ...cached]);
  return data.project;
}
