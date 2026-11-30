/** Skill groups. No percentages or levels. Keep each group short (4–6 items). */
export interface SkillGroup {
  name: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { name: 'Web Development', items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Vite'] },
  { name: 'App Development', items: ['Electron', 'React', 'TypeScript', 'SQLite'] },
  { name: 'AI Video', items: ['Higgsfield', 'Seedance', 'After Effects MCP', 'ExtendScript'] },
  { name: 'Video Editing', items: ['Premiere Pro', 'After Effects', 'Reels & Shorts', 'Captions'] },
  { name: 'Graphic Design', items: ['Instagram posts', 'Thumbnails', 'Posters', 'Branding'] },
  { name: 'AI & Marketing', items: ['AI-assisted coding', 'Prompt engineering', 'Lead generation', 'WhatsApp marketing'] },
];
