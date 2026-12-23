export type QType = 'mcq' | 'mtf' | 'sata' | 'gap' | 'tf' | 'essay' | 'viva';

export interface Question {
  id: string;
  type: QType;
  bloom: number;
  topic: number[];
  stem: string;
  marks: number;
  time_s: number;
  difficulty?: number;
  tags?: string[];
  explanation?: string;
  source_vo?: string;
  reviewed?: boolean;
  options?: string[];
  answer?: number | boolean;
  answers?: number[] | string[][];
  statements?: { text: string; answer: boolean; why?: string }[];
  tolerance?: number | number[];
  model_answer?: string;
  marking_points?: { point: string; marks: number }[];
  // added by the app
  _video?: string;
  _subject?: string;
  _sub?: string;
}

export interface Bank {
  meta: { video: string; title?: string; course?: string; subcourse?: string };
  questions: Question[];
}

export interface BankIndexEntry {
  video: string;
  course: string;
  file: string;
  title: string;
  published: number;
  total: number;
  reviewed: number;
  types: Record<string, number>;
  subject?: string;
  sub?: string;
  hidden?: boolean;
}

export interface DataIndex {
  showUnreviewed: boolean;
  banks: BankIndexEntry[];
  subcourses: Record<string, string>;
}

export interface Topic { n: number; title: string; points: string; status: string; videos: string[] }
export interface SubCourse { num: string; slug: string; name: string; level: string; description: string; topics: Topic[]; favourites: string[] }
export interface Subject { num: string; slug: string; name: string; intro: string; subcourses: SubCourse[]; videos: number }
export interface Video {
  folder: string; subject: string; sub: string; subSlug: string | null; topics: number[];
  title: string; subtitle: string; youtube: string | null; hidden: boolean;
  bank: string | null; questions: number; pdfs: string[];
}
export interface Download { file: string; name: string; video: string | null; subject: string | null; kb: number }

/** A student's response to one question. */
export type Response =
  | { kind: 'choice'; value: number | null }          // mcq
  | { kind: 'bool'; value: boolean | null }           // tf
  | { kind: 'multi'; value: number[] }                // sata
  | { kind: 'mtf'; value: (boolean | null)[] }        // mtf
  | { kind: 'gap'; value: string[] };                 // gap

export const BLOOM = ['', 'Remember', 'Understand', 'Apply', 'Analyse', 'Evaluate', 'Create'];
export const TYPE_LABEL: Record<string, string> = {
  mcq: 'Single best answer', tf: 'True or false', sata: 'Select all that apply',
  mtf: 'Multiple true/false', gap: 'Fill in the gap', essay: 'Essay', viva: 'Viva',
};
export const isObjective = (q: Question) => q.type !== 'essay' && q.type !== 'viva';
