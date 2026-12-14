import type { AnnotatedWorkEntry, ScholarlyMonograph, Theorist } from '../types/theory';

export type WorkFormat = 'Book' | 'Essay / Lecture' | 'Treatise / Dialogue' | 'Collection';

export interface TheoristWorkItem {
  id: string;
  title: string;
  year: string;
  sortYear: number;
  format: WorkFormat;
  isStarter: boolean;
  summary: string;
  genreAndContext?: string;
  keyChaptersOrMoves?: string;
  lastingLegacy?: string;
  copyText: string;
}

export type WorkFormatFilter = 'all' | 'Book' | 'Essay / Lecture' | 'Treatise / Dialogue' | 'Collection';

export interface StyledTextSegment {
  text: string;
  style: 'normal' | 'bold' | 'italic';
}

/**
 * Safely parses inline **bold** and *italic* emphasis found in monograph prose
 * into plain JSX-ready segments without raw markdown asterisks.
 */
export function parseStyledText(input: string): StyledTextSegment[] {
  if (!input) return [];
  const segments: StyledTextSegment[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: input.slice(lastIndex, match.index), style: 'normal' });
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      segments.push({ text: token.slice(2, -2), style: 'bold' });
    } else if (token.startsWith('*') && token.endsWith('*') && token.length > 2) {
      segments.push({ text: token.slice(1, -1), style: 'italic' });
    } else {
      segments.push({ text: token, style: 'normal' });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ text: input.slice(lastIndex), style: 'normal' });
  }
  return segments;
}

function normalizeWorkTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[“”"'`’‘]/g, '')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[:;,.!?—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function titlesReferToSameWork(a: string, b: string): boolean {
  const na = normalizeWorkTitle(a);
  const nb = normalizeWorkTitle(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  const shorter = na.length <= nb.length ? na : nb;
  const longer = na.length <= nb.length ? nb : na;
  if (shorter.length >= 6 && longer.startsWith(shorter)) {
    return true;
  }
  return false;
}

export function inferWorkFormat(title: string, genreAndContext = ''): WorkFormat {
  const trimmedTitle = title.trim();
  const combined = `${trimmedTitle} ${genreAndContext}`.toLowerCase();

  if (
    trimmedTitle.startsWith('“') ||
    trimmedTitle.startsWith('"') ||
    /\b(tanner lecture|nobel lecture|sem?inal essay|landmark essay|essay|article|manifesto|address|speech|pamphlet|letter|paper)\b/.test(
      combined
    )
  ) {
    // Keep explicitly book-length studies/collections of essays/lectures classified accurately
    if (!/\b(anthology|selected essays|collected|collection|monograph|novel|book)\b/.test(combined)) {
      return 'Essay / Lecture';
    }
  }
  if (/\b(dialogue|treatise|poetics|epistle|meditations|enquiry|critique of)\b/.test(combined)) {
    return 'Treatise / Dialogue';
  }
  if (/\b(anthology|selected essays|collected|collection|conversations|reader)\b/.test(combined)) {
    return 'Collection';
  }
  return 'Book';
}

function parseSortYearFromString(year: string, fallback: number): number {
  const bceMatch = year.match(/(\d+)\s*BCE/i);
  if (bceMatch) {
    return -Number.parseInt(bceMatch[1], 10);
  }
  const yearMatch = year.match(/(\d{3,4})/);
  if (yearMatch) {
    return Number.parseInt(yearMatch[1], 10);
  }
  return fallback;
}

/**
 * Merges `theorist.majorWorks` and `monograph.annotatedWorks` into a single deduplicated,
 * student-friendly guide showing every important book, treatise, or essay a thinker wrote.
 */
export function getTheoristReadingGuide(
  theorist: Theorist,
  monograph: ScholarlyMonograph
): TheoristWorkItem[] {
  const items: TheoristWorkItem[] = [];
  const usedAnnotatedIndices = new Set<number>();

  const starterTargetTitle = monograph.annotatedWorks[0]?.title ?? theorist.majorWorks[0]?.title ?? '';

  const findAnnotatedMatch = (title: string): AnnotatedWorkEntry | undefined => {
    const idx = monograph.annotatedWorks.findIndex((ann, i) => {
      if (usedAnnotatedIndices.has(i)) return false;
      return titlesReferToSameWork(title, ann.title);
    });
    if (idx === -1) return undefined;
    usedAnnotatedIndices.add(idx);
    return monograph.annotatedWorks[idx];
  };

  theorist.majorWorks.forEach((mw, idx) => {
    const ann = findAnnotatedMatch(mw.title);
    const displayTitle = ann && ann.title.length >= mw.title.length ? ann.title : mw.title;
    const displayYear = ann?.year && ann.year.length > mw.year.length ? ann.year : mw.year;
    const isStarter =
      idx === 0 || (starterTargetTitle.length > 0 && titlesReferToSameWork(displayTitle, starterTargetTitle));

    items.push({
      id: `${theorist.id}-work-${idx}`,
      title: displayTitle,
      year: displayYear,
      sortYear: mw.sortYear,
      format: inferWorkFormat(displayTitle, ann?.genreAndContext),
      isStarter,
      summary: ann ? ann.centralArgument : mw.significance,
      genreAndContext: ann?.genreAndContext,
      keyChaptersOrMoves: ann?.keyChaptersOrMoves,
      lastingLegacy: ann?.lastingLegacy,
      copyText: `${theorist.name} — ${displayTitle} (${displayYear})`,
    });
  });

  // Include any additional key books/essays documented in annotatedWorks
  monograph.annotatedWorks.forEach((ann, idx) => {
    if (usedAnnotatedIndices.has(idx)) return;
    const alreadyPresent = items.some((it) => titlesReferToSameWork(it.title, ann.title));
    if (alreadyPresent) return;

    items.push({
      id: `${theorist.id}-ann-${idx}`,
      title: ann.title,
      year: ann.year,
      sortYear: parseSortYearFromString(ann.year, theorist.sortYear),
      format: inferWorkFormat(ann.title, ann.genreAndContext),
      isStarter: idx === 0 && !items.some((it) => it.isStarter),
      summary: ann.centralArgument,
      genreAndContext: ann.genreAndContext,
      keyChaptersOrMoves: ann.keyChaptersOrMoves,
      lastingLegacy: ann.lastingLegacy,
      copyText: `${theorist.name} — ${ann.title} (${ann.year})`,
    });
  });

  if (items.length > 0 && !items.some((it) => it.isStarter)) {
    items[0].isStarter = true;
  }

  return items;
}

export function filterTheoristWorks(
  works: TheoristWorkItem[],
  options: { query?: string; format?: WorkFormatFilter }
): TheoristWorkItem[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const format = options.format ?? 'all';

  return works.filter((w) => {
    if (format !== 'all' && w.format !== format) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      w.title,
      w.year,
      w.format,
      w.summary,
      w.genreAndContext ?? '',
      w.keyChaptersOrMoves ?? '',
      w.lastingLegacy ?? '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function findMatchingWorksForQuery(
  theorist: Theorist,
  monograph: ScholarlyMonograph | undefined,
  query: string
): TheoristWorkItem[] {
  const guide = monograph
    ? getTheoristReadingGuide(theorist, monograph)
    : theorist.majorWorks.map((mw, idx) => ({
        id: `${theorist.id}-work-${idx}`,
        title: mw.title,
        year: mw.year,
        sortYear: mw.sortYear,
        format: inferWorkFormat(mw.title),
        isStarter: idx === 0,
        summary: mw.significance,
        copyText: `${theorist.name} — ${mw.title} (${mw.year})`,
      }));
  return filterTheoristWorks(guide, { query });
}
