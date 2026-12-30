// Catches editing mistakes in src/data.js before they reach the live site.
import { existsSync } from 'node:fs';
import { about, also, profile, projects, skills, wall } from '../src/data.ts';

const problems: string[] = [];
const image = (file: string, where: string) => {
  if (!existsSync(new URL(`../public/img/${file}`, import.meta.url))) problems.push(`${where}: public/img/${file} is missing`);
};
const both = (pair: unknown, where: string) => {
  if (!Array.isArray(pair) || pair.length !== 2 || !pair.every((x) => typeof x === 'string' && x.trim())) {
    problems.push(`${where}: needs ['English', 'عربي']`);
  }
};

const taken = new Set(['home', 'about', 'work', 'offline', 'skills', 'contact', 'root']);
for (const p of projects) {
  const at = `project "${p.id ?? p.name}"`;
  if (!/^[a-z0-9-]+$/.test(p.id ?? '')) problems.push(`${at}: id must be lowercase English letters, digits or -`);
  if (taken.has(p.id)) problems.push(`${at}: id "${p.id}" is already used`);
  taken.add(p.id);
  if (!p.name) problems.push(`${at}: name is missing`);
  for (const key of ['one', 'problem', 'built', 'status'] as const) both(p[key], `${at}.${key}`);
  if (!Array.isArray(p.tags)) problems.push(`${at}: tags must be a list`);
  if (!Array.isArray(p.links)) problems.push(`${at}: links must be a list`);
  else p.links.forEach((l) => both(l.label, `${at} link label`));
  if (!p.desk && !p.diagram) problems.push(`${at}: add desk: desk('file.webp', 'description'), or diagram: true`);
  for (const shot of [p.desk, p.phone]) if (shot) image(shot.src, at);
}
image(profile.photo, 'profile.photo');
wall.flat().forEach((file) => image(file, 'wall'));
(['name', 'availability', 'intro'] as const).forEach((k) => both(profile[k], `profile.${k}`));
profile.roles.forEach((r) => both(r, 'profile.roles'));
both(about.big, 'about.big');
both(about.small, 'about.small');
about.facts.forEach((f) => { both(f.title, 'about.facts title'); both(f.text, 'about.facts text'); });
also.forEach((x) => both(x.text, 'also'));
skills.forEach(([title]) => both(title, 'skills title'));

if (problems.length) {
  console.error(`\nsrc/data.ts has ${problems.length} problem(s):\n- ${problems.join('\n- ')}\n`);
  process.exit(1);
}
console.log('data.ts: OK');
