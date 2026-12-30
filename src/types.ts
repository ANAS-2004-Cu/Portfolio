// Shapes of the content in data.ts. TypeScript checks every edit against these.
export type Lang = 'en' | 'ar';

/** ['English', 'عربي'] */
export type Pair = [en: string, ar: string];

export interface Profile {
  name: Pair;
  email: string;
  github: string;
  linkedin: string;
  telegram: string;
  photo: string;
  availability: Pair;
  intro: Pair;
  roles: Pair[];
}

export interface About {
  big: Pair;
  small: Pair;
  rings: string[][];
  facts: { title: Pair; text: Pair }[];
}

export interface CrewSettings {
  play: 'first-visit' | 'always' | 'off';
  names: string[];
}

export interface Shot {
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface Link {
  label: Pair;
  href: string;
}

export interface Project {
  id: string;
  name: string;
  tone: string;
  desk?: Shot;
  phone?: Shot;
  /** Draw the modules diagram when there is no screenshot */
  diagram?: boolean;
  one: Pair;
  tags: string[];
  problem: Pair;
  built: Pair;
  status: Pair;
  links: Link[];
}

export interface Note {
  name?: string;
  href?: string;
  text: Pair;
}
