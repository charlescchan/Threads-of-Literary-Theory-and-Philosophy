import type { BibliographicSource, CitationFormat } from '../types/theory';

export interface CitationSegment {
  text: string;
  italic?: boolean;
}

export interface FormattedCitation {
  segments: CitationSegment[];
  plainText: string;
}

/**
 * Converts a "Last, First Middle" author string into APA 7th format ("Last, F. M.").
 * Preserves single-name classical authors (e.g. "Plato", "Aristotle", "Longinus")
 * and intentional lowercase stylings (e.g. "hooks, bell" -> "hooks, b.").
 */
export function formatAuthorApa(author: string): string {
  const trimmed = author.trim();
  if (!trimmed.includes(',')) {
    return trimmed;
  }
  const [rawLast, ...rest] = trimmed.split(',');
  const last = rawLast.trim();
  const given = rest.join(',').trim();
  if (!given) return last;

  const isLowercaseStylized = last === last.toLowerCase() && given === given.toLowerCase();
  const tokens = given.split(/\s+/).filter(Boolean);
  const initials = tokens
    .map((token) => {
      // Preserve hyphenated given names like "Jean-Paul" -> "J.-P."
      if (token.includes('-')) {
        return token
          .split('-')
          .filter(Boolean)
          .map((part) => {
            const ch = part[0];
            return `${isLowercaseStylized ? ch.toLowerCase() : ch.toUpperCase()}.`;
          })
          .join('-');
      }
      // Already an initial like "W." or "E."
      if (/^[A-Za-z]\.$/.test(token)) {
        return isLowercaseStylized ? token.toLowerCase() : token.toUpperCase();
      }
      const ch = token[0];
      return `${isLowercaseStylized ? ch.toLowerCase() : ch.toUpperCase()}.`;
    })
    .join(' ');

  return `${last}, ${initials}`;
}

export function formatAuthorsApa(authors: string[]): string {
  if (authors.length === 0) return '';
  const formatted = authors.map(formatAuthorApa);
  if (formatted.length === 1) return formatted[0];
  if (formatted.length === 2) return `${formatted[0]}, & ${formatted[1]}`;
  return `${formatted.slice(0, -1).join(', ')}, & ${formatted[formatted.length - 1]}`;
}

/**
 * Inverts "Last, First Middle" to "First Middle Last" for secondary authors in MLA 9th.
 */
function invertToNaturalOrder(author: string): string {
  const trimmed = author.trim();
  if (!trimmed.includes(',')) return trimmed;
  const [last, ...rest] = trimmed.split(',');
  const given = rest.join(',').trim();
  return given ? `${given} ${last.trim()}` : last.trim();
}

/**
 * Formats an author list according to MLA 9th edition:
 * - 1 author: "Last, First"
 * - 2 authors: "Last, First, and First2 Last2"
 * - 3+ authors: "Last, First, et al."
 */
export function formatAuthorsMla(authors: string[]): string {
  if (authors.length === 0) return '';
  if (authors.length === 1) return authors[0].trim();
  if (authors.length === 2) {
    return `${authors[0].trim()}, and ${invertToNaturalOrder(authors[1])}`;
  }
  return `${authors[0].trim()}, et al.`;
}

function ensurePeriod(str: string): string {
  const trimmed = str.trim();
  if (!trimmed) return '';
  return /[.?!]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function toPlainText(segments: CitationSegment[]): string {
  return segments.map((s) => s.text).join('');
}

/**
 * Formats a BibliographicSource in strict APA 7th Edition or MLA 9th Edition,
 * returning structured italic/roman segments for clean semantic HTML rendering
 * as well as an exact plain-text string for clipboard copy.
 */
export function formatCitation(
  source: BibliographicSource,
  format: CitationFormat
): FormattedCitation {
  const segments: CitationSegment[] = [];

  if (format === 'apa') {
    const authorsStr = formatAuthorsApa(source.authors);
    if (authorsStr) {
      segments.push({ text: `${ensurePeriod(authorsStr)} ` });
    }
    segments.push({ text: `(${source.year}). ` });

    if (source.containerTitle) {
      // Article, chapter, or encyclopedia entry
      segments.push({ text: `${ensurePeriod(source.title)} ` });

      if (source.editorsOrTranslators) {
        segments.push({ text: `In ${source.editorsOrTranslators}, ` });
      }
      segments.push({ text: source.containerTitle, italic: true });

      const parens: string[] = [];
      if (source.edition) parens.push(source.edition);
      if (source.pages) {
        const prefix = source.pages.includes('-') || source.pages.includes('–') ? 'pp.' : 'p.';
        parens.push(`${prefix} ${source.pages}`);
      }
      if (parens.length > 0) {
        segments.push({ text: ` (${parens.join(', ')})` });
      }
      segments.push({ text: '.' });

      if (source.publisher) {
        segments.push({ text: ` ${ensurePeriod(source.publisher)}` });
      }
    } else {
      // Standalone book / monograph
      segments.push({ text: source.title, italic: true });

      const parens: string[] = [];
      if (source.editorsOrTranslators) parens.push(source.editorsOrTranslators);
      if (source.edition) parens.push(source.edition);

      if (parens.length > 0) {
        segments.push({ text: ` (${parens.join('; ')})` });
      }
      segments.push({ text: '.' });

      if (source.publisher) {
        segments.push({ text: ` ${ensurePeriod(source.publisher)}` });
      }
    }

    if (source.originalYear && source.originalYear !== source.year) {
      segments.push({ text: ` (Original work published ${source.originalYear})` });
    }

    return {
      segments,
      plainText: toPlainText(segments).trim(),
    };
  }

  // MLA 9th Edition
  const authorsStr = formatAuthorsMla(source.authors);
  if (authorsStr) {
    segments.push({ text: `${ensurePeriod(authorsStr)} ` });
  }

  if (source.containerTitle) {
    // Chapter, essay, journal article, or encyclopedia entry
    const cleanTitle = source.title.replace(/\.$/, '');
    const titleHasTerminal = /[?!]$/.test(cleanTitle);
    segments.push({ text: `“${cleanTitle}${titleHasTerminal ? '' : '.'}” ` });
    segments.push({ text: source.containerTitle, italic: true });

    const metaParts: string[] = [];
    if (source.editorFull) metaParts.push(`edited by ${source.editorFull}`);
    if (source.translatorFull) metaParts.push(`translated by ${source.translatorFull}`);
    if (source.edition) metaParts.push(source.edition);
    if (source.publisher) metaParts.push(source.publisher);
    metaParts.push(source.year);
    if (source.pages) {
      const prefix = source.pages.includes('-') || source.pages.includes('–') ? 'pp.' : 'p.';
      metaParts.push(`${prefix} ${source.pages}`);
    }

    segments.push({ text: `, ${metaParts.join(', ')}.` });
  } else {
    // Standalone book / monograph
    const cleanTitle = source.title.replace(/\.$/, '');
    const titleHasTerminal = /[?!]$/.test(cleanTitle);
    segments.push({ text: `${cleanTitle}${titleHasTerminal ? '' : '.'}`, italic: true });

    const leadParts: string[] = [];
    if (source.originalYear && source.originalYear !== source.year) {
      leadParts.push(`${source.originalYear}.`);
    }

    const detailParts: string[] = [];
    if (source.translatorFull) detailParts.push(`Translated by ${source.translatorFull}`);
    if (source.editorFull) detailParts.push(`Edited by ${source.editorFull}`);
    if (source.edition) detailParts.push(source.edition);

    if (leadParts.length > 0) {
      segments.push({ text: ` ${leadParts.join(' ')}` });
    }

    const pubClause: string[] = [];
    if (source.publisher) pubClause.push(source.publisher);
    pubClause.push(source.year);

    if (detailParts.length > 0) {
      segments.push({ text: ` ${detailParts.join(', ')}, ${pubClause.join(', ')}.` });
    } else {
      segments.push({ text: ` ${pubClause.join(', ')}.` });
    }
  }

  return {
    segments,
    plainText: toPlainText(segments).trim(),
  };
}

/**
 * Formats an entire list of sources as a clean multi-line bibliography string
 * suitable for copying into a paper or syllabus.
 */
export function formatBibliographyText(
  sources: BibliographicSource[],
  format: CitationFormat
): string {
  return sources.map((src) => formatCitation(src, format).plainText).join('\n\n');
}
