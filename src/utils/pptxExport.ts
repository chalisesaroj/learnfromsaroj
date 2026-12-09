/**
 * PowerPoint (.pptx) Presentation Generator for Engineering Course Decks
 * Publication-grade visual and mathematical support:
 * - True LaTeX mathematical equation rendering via MathJax -> crisp high-DPI PNG
 * - High-resolution vector SVG diagrams (up to 2880px / 2560px) & macro technical photos
 * - Structured 3-column symbol definitions and step-by-step worked numerical cards
 * - Native PowerPoint speaker notes and course metadata
 *
 * Author Attribution: Er. Saroj Chalise
 * BE Mechanical (IOE Pulchowk, 2014) | ME Mechanical (IOE Pulchowk, 2019)
 * Course: MEC 232 · Instrumentation and Measurement · Pokhara University
 */

import pptxgen from 'pptxgenjs';
import { ChapterConfig } from '../data/chaptersData';
import { SlideData, FormulaSymbolItem } from '../types/chapterDeck';
import { latexToTransparentPngBrowser } from './mathSvg';
import { resolvePublicAssetUrl } from './assetUrl';

export interface MathPngResult {
  data: string;
  aspect: number;
  viewBoxHeight?: number;
}

export interface PptxExportOptions {
  includeNotes?: boolean;
  onProgress?: (current: number, total: number, status: string) => void;
  resolveImage?: (rawPath: string) => Promise<{ path?: string; data?: string }> | { path?: string; data?: string };
  svgToPng?: (svg: string) => Promise<string> | string;
  mathToPng?: (latex: string, display?: boolean, colorHex?: string) => Promise<MathPngResult | null> | MathPngResult | null;
}

/**
 * Encodes SVG string to Base64 data URI universally across Node and Browser
 */
function svgToBase64(svg: string): string {
  if (!svg) return '';
  let cleaned = svg.trim();
  if (!cleaned.includes('xmlns=')) {
    cleaned = cleaned.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  if (typeof Buffer !== 'undefined') {
    return 'data:image/svg+xml;base64,' + Buffer.from(cleaned).toString('base64');
  } else if (typeof btoa !== 'undefined') {
    return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(cleaned)));
  }
  return '';
}

/**
 * Converts an SVG string into a genuine high-resolution PNG data URI in the browser (2560 x 1440 QHD)
 */
export async function svgToPngDataUrlBrowser(svg: string, width = 2560, height = 1440): Promise<string> {
  if (!svg || typeof window === 'undefined') return '';
  return new Promise((resolve) => {
    try {
      let cleaned = svg.trim();
      if (!cleaned.includes('xmlns=')) {
        cleaned = cleaned.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      cleaned = cleaned.replace(/<svg\b([^>]*)>/i, (_m, attrs: string) => {
        const stripped = attrs
          .replace(/\swidth\s*=\s*["'][^"']*["']/gi, '')
          .replace(/\sheight\s*=\s*["'][^"']*["']/gi, '');
        return `<svg${stripped} width="${width}" height="${height}">`;
      });
      const blob = new Blob([cleaned], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/png');
            URL.revokeObjectURL(url);
            resolve(dataUrl);
            return;
          }
        } catch (err) {
          console.warn('Canvas rasterization error:', err);
        }
        URL.revokeObjectURL(url);
        resolve('');
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve('');
      };
      img.src = url;
    } catch {
      resolve('');
    }
  });
}

/**
 * Browser image resolver: fetches relative or local image URLs and converts them to base64
 */
async function browserImageResolver(rawPath: string): Promise<{ data?: string; path?: string }> {
  if (!rawPath) return {};
  if (rawPath.startsWith('data:')) return { data: rawPath };
  const resolved = resolvePublicAssetUrl(rawPath);
  if (typeof window !== 'undefined') {
    try {
      const res = await fetch(resolved);
      if (res.ok) {
        const blob = await res.blob();
        const base64 = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = () => resolve('');
          reader.readAsDataURL(blob);
        });
        if (base64) return { data: base64 };
      }
    } catch (e) {
      console.warn('Could not fetch browser image as base64', resolved, e);
    }
  }
  return { path: resolved };
}

/**
 * Resolves image paths across Node.js (converts local /assets to base64 or absolute path)
 */
function resolveImageSource(rawPath: string): { path?: string; data?: string } {
  if (!rawPath) return {};
  if (rawPath.startsWith('data:')) {
    return { data: rawPath };
  }
  if (typeof window === 'undefined') {
    try {
      const fs = (globalThis as any).process?.mainModule?.require
        ? (globalThis as any).process.mainModule.require('fs')
        : null;
      const pathModule = (globalThis as any).process?.mainModule?.require
        ? (globalThis as any).process.mainModule.require('path')
        : null;

      if (fs && pathModule) {
        let clean = rawPath.startsWith('/') ? rawPath.slice(1) : rawPath;
        let full = pathModule.resolve('public', clean);
        if (!fs.existsSync(full)) {
          full = pathModule.resolve(clean);
        }
        if (fs.existsSync(full)) {
          const ext = pathModule.extname(full).toLowerCase().replace('.', '');
          const mime = ext === 'png' ? 'image/png' : ext === 'svg' ? 'image/svg+xml' : 'image/jpeg';
          const b64 = fs.readFileSync(full).toString('base64');
          return { data: `data:${mime};base64,${b64}` };
        }
      }
    } catch {
      // Fallback
    }
  }
  return { path: rawPath };
}

const SUBSCRIPT_MAP: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  'a': 'ₐ', 'e': 'ₑ', 'h': 'ₕ', 'i': 'ᵢ', 'j': 'ⱼ',
  'k': 'ₖ', 'l': 'ₗ', 'm': 'ₘ', 'n': 'ₙ', 'o': 'ₒ',
  'p': 'ₚ', 'r': 'ᵣ', 's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ',
  'v': 'ᵥ', 'x': 'ₓ'
};

const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  'n': 'ⁿ', 'i': 'ⁱ'
};

function toUnicodeSub(str: string): string {
  const chars = str.split('');
  if (chars.every((c) => SUBSCRIPT_MAP[c])) {
    return chars.map((c) => SUBSCRIPT_MAP[c]).join('');
  }
  return '_' + str;
}

function toUnicodeSup(str: string): string {
  const chars = str.split('');
  if (chars.every((c) => SUPERSCRIPT_MAP[c])) {
    return chars.map((c) => SUPERSCRIPT_MAP[c]).join('');
  }
  return '^' + str;
}

/**
 * Formats raw LaTeX equations into clean, professional mathematical unicode notation (used for inline bullet prose & fallback)
 */
export function formatMathFormula(latex: string): string {
  if (!latex) return '';
  let out = latex
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
    .replace(/\\bar\{([^{}]+)\}/g, '$1̄')
    .replace(/\\hat\{([^{}]+)\}/g, '$1̂')
    .replace(/\\partial/g, '∂')
    .replace(/\\int_\{([^}]+)\}\^\{([^}]+)\}/g, '∫($1 to $2)')
    .replace(/\\int/g, '∫')
    .replace(/\\sum_\{([^}]+)\}\^\{([^}]+)\}/g, '∑($1 to $2)')
    .replace(/\\sum_\{([^}]+)\}/g, '∑($1)')
    .replace(/\\sum/g, '∑')
    .replace(/\\lim_\{([^}]+)\}/g, 'lim($1)')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\delta/g, 'δ')
    .replace(/\\mu\\epsilon/g, 'με')
    .replace(/\\epsilon/g, 'ε')
    .replace(/\\mu/g, 'μ')
    .replace(/\\sigma/g, 'σ')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\tau/g, 'τ')
    .replace(/\\nu/g, 'ν')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\theta/g, 'θ')
    .replace(/\\omega/g, 'ω')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\pi/g, 'π')
    .replace(/\\phi/g, 'ϕ')
    .replace(/\\ell/g, 'ℓ')
    .replace(/\\angle/g, '∠')
    .replace(/\^\\circ/g, '°')
    .replace(/\\circ/g, '°')
    .replace(/\\left\(/g, '(')
    .replace(/\\right\)/g, ')')
    .replace(/\\left\[/g, '[')
    .replace(/\\right\]/g, ']')
    .replace(/\\left\|/g, '|')
    .replace(/\\right\|/g, '|')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\ast/g, '*')
    .replace(/\\pm/g, '±')
    .replace(/\\approx/g, '≈')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\ne/g, '≠')
    .replace(/\\infty/g, '∞')
    .replace(/\\to/g, '→')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\leftrightarrow/g, '↔')
    .replace(/\\implies/g, '  ⇒  ')
    .replace(/\\Longleftrightarrow/g, '  ⟺  ')
    .replace(/\\iff/g, '  ⟺  ')
    .replace(/\\xrightarrow\{([^}]+)\}/g, '  ──[$1]──>  ')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathbf\{([^}]+)\}/g, '$1')
    .replace(/\\mathrm\{([^}]+)\}/g, '$1')
    .replace(/\\mathcal\{([^}]+)\}/g, '$1')
    .replace(/\\operatorname\{([^}]+)\}/g, '$1')
    .replace(/\\quad/g, '   ')
    .replace(/\\qquad/g, '    ')
    .replace(/\\;/g, ' ')
    .replace(/\\,/g, ' ')
    .replace(/\\!/g, '')
    .replace(/\\%/g, '%')
    .replace(/\\\\/g, '\n');

  out = out
    .replace(/_\{([^{}]+)\}/g, (_, g) => toUnicodeSub(g))
    .replace(/_([a-zA-Z0-9])/g, (_, g) => toUnicodeSub(g))
    .replace(/\^\{([^{}]+)\}/g, (_, g) => toUnicodeSup(g))
    .replace(/\^([0-9ni+-])/g, (_, g) => toUnicodeSup(g))
    .replace(/[\${}]/g, '')
    .trim();

  return out;
}

/**
 * Clean markdown formatting for general text strings
 */
function cleanText(raw: string): string {
  if (!raw) return '';
  return formatMathFormula(
    raw
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '$1 ($2)')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
  );
}

/**
 * Breaks a bullet with **Lead-in:** into lead-in and body for bold formatting
 */
function parseBulletParts(bullet: string): { lead: string; body: string } {
  const match = bullet.match(/^\*\*(.*?)\*\*\s*(.*)$/);
  if (match) {
    return { lead: cleanText(match[1]), body: cleanText(match[2]) };
  }
  return { lead: '', body: cleanText(bullet) };
}

/**
 * Helper to place a MathJax-rendered PNG equation neatly centered or left-aligned inside a target bounding box.
 * Returns true if placed as crisp image, false if fallback text is needed.
 */
async function addMathImageToSlide(
  slide: any,
  latex: string,
  box: { x: number; y: number; w: number; h: number; align?: 'center' | 'left'; colorHex?: string; display?: boolean; maxHeightInches?: number; scaleMult?: number },
  mathRenderer: ((latex: string, display?: boolean, colorHex?: string) => Promise<MathPngResult | null> | MathPngResult | null) | null
): Promise<boolean> {
  if (!latex || !mathRenderer) return false;
  try {
    const rendered = await mathRenderer(latex, box.display ?? true, box.colorHex ?? '#172B45');
    if (!rendered || !rendered.data || !rendered.aspect) return false;

    const scaleMult = box.scaleMult ?? 1;
    // Base natural height calibrated to viewBoxHeight so small formulas don't blow up huge while tall fractions remain crisp
    const vbH = rendered.viewBoxHeight || 1200;
    const baseNaturalH = Math.max(0.28 * scaleMult, Math.min(box.h, (vbH / 1600) * 0.50 * scaleMult));
    let targetH = box.maxHeightInches ? Math.min(baseNaturalH, box.maxHeightInches) : baseNaturalH;
    // For primary equations inside generous boxes, boost scale for classroom projector readability
    if (box.h >= 0.6 * scaleMult) {
      targetH = Math.min(box.h * 0.90, Math.max(0.36 * scaleMult, (vbH / 1600) * 0.66 * scaleMult));
    }

    let targetW = targetH * rendered.aspect;
    if (targetW > box.w) {
      const ratio = box.w / targetW;
      targetW = box.w;
      targetH = targetH * ratio;
    }

    const posX = box.align === 'left' ? box.x : box.x + (box.w - targetW) / 2;
    const posY = box.y + (box.h - targetH) / 2;

    slide.addImage({
      data: rendered.data,
      x: posX,
      y: posY,
      w: targetW,
      h: targetH
    });
    return true;
  } catch (err) {
    console.warn('Math image render fallback triggered:', err);
    return false;
  }
}

/**
 * Exports any chapter configuration into a PowerPoint (.pptx) file
 */
export async function exportChapterToPptx(
  chapter: ChapterConfig,
  options: PptxExportOptions = {}
): Promise<Blob | Buffer | void> {
  const { includeNotes = true, onProgress, resolveImage, svgToPng, mathToPng } = options;
  const imageResolver = resolveImage || (typeof window !== 'undefined' ? browserImageResolver : resolveImageSource);
  const svgRasterizer = svgToPng || (typeof window !== 'undefined' ? svgToPngDataUrlBrowser : null);
  const mathRasterizer =
    mathToPng ||
    (typeof window !== 'undefined'
      ? (latex: string, display = true, colorHex = '#172B45') =>
          latexToTransparentPngBrowser(latex, display, colorHex, 340)
      : null);

  const isStrictU4 = chapter.id === 'unit4';
  const pptx = new pptxgen();
  pptx.layout = isStrictU4 ? 'LAYOUT_WIDE' : 'LAYOUT_16x9'; // 13.333 x 7.5 in for strict 18-22pt Unit IV, 10 x 5.625 in otherwise
  pptx.author = 'Er. Saroj Chalise';
  pptx.company = 'Pokhara University / IOE Pulchowk';
  pptx.subject = 'MEC 232: Instrumentation and Measurement';
  pptx.title = `${chapter.unitNumber}: ${chapter.title}`;

  const SX = isStrictU4 ? 1.3333 : 1;
  const SY = isStrictU4 ? 1.3333 : 1;
  const pt = (standardPt: number, u4Pt?: number): number =>
    isStrictU4 ? Math.max(18, Math.min(22, Math.round(u4Pt ?? standardPt))) : standardPt;

  const slides = chapter.slides || [];
  const figures = chapter.figures || {};
  const total = slides.length;

  // Global Design System Palette
  const C_DARK_BG = '101B2A';
  const C_LIGHT_BG = 'F8FAFC';
  const C_WHITE = 'FFFFFF';
  const C_NAVY = '172B45';
  const C_SLATE = '334155';
  const C_MUTED = '64748B';
  const C_TEAL = '147D8B';
  const C_AMBER = 'D97706';
  const C_BORDER = 'E2E8F0';

  for (let i = 0; i < slides.length; i++) {
    const s: SlideData = slides[i];
    if (onProgress) {
      onProgress(i + 1, total, `Generating slide ${i + 1} of ${total}: ${s.title.slice(0, 30)}...`);
    }

    const isDark = s.type === 'title' || s.type === 'section-divider';
    const slide = pptx.addSlide();
    slide.background = { color: isDark ? C_DARK_BG : C_LIGHT_BG };

    // Native PowerPoint Speaker Notes
    if (includeNotes && (s.speakerNotes || s.takeaway || s.youtubeVideo)) {
      const parts: string[] = [];
      if (s.speakerNotes) {
        parts.push(cleanText(s.speakerNotes));
      }
      if (s.takeaway) {
        parts.push(`[CORE TAKEAWAY]: ${cleanText(s.takeaway)}`);
      }
      if (s.youtubeVideo) {
        const watchUrl = `https://www.youtube.com/watch?v=${s.youtubeVideo.videoId}${
          s.youtubeVideo.startSeconds ? `&t=${s.youtubeVideo.startSeconds}s` : ''
        }`;
        parts.push(
          `[RELATED YOUTUBE VIDEO]: ${s.youtubeVideo.title}${
            s.youtubeVideo.channel ? ` (${s.youtubeVideo.channel})` : ''
          } — ${watchUrl}`
        );
      }
      slide.addNotes(parts.join('\n\n'));
    }

    // Common Footer (Every slide except Title)
    if (s.type !== 'title') {
      slide.addText(
        [
          { text: `${chapter.unitNumber} · MEC 232 · Er. Saroj Chalise`, options: { bold: true, color: isDark ? '94A3B8' : '64748B' } },
          { text: `   |   Slide ${i + 1} of ${total}`, options: { color: isDark ? 'CBD5E1' : '64748B' } }
        ],
        {
          x: 0.8 * SX,
          y: isStrictU4 ? 6.98 : 5.2,
          w: 8.4 * SX,
          h: isStrictU4 ? 0.42 : 0.35,
          fontSize: pt(9, 18),
          fontFace: 'Arial',
          align: 'left'
        }
      );
    }

    // -------------------------------------------------------------------------
    // 1. TITLE SLIDE
    // -------------------------------------------------------------------------
    if (s.type === 'title') {
      slide.addText(
        `POKHARA UNIVERSITY  ·  BE MECHANICAL  ·  COURSE CODE: MEC 232`,
        {
          x: 0.8 * SX,
          y: 0.55 * SY,
          w: 8.4 * SX,
          h: 0.4 * SY,
          fontSize: pt(11, 18),
          fontFace: 'Arial',
          color: '38BDF8',
          bold: true
        }
      );

      const hasTitleImg = !!s.imageUrl;
      const titleW = (hasTitleImg ? 5.2 : 8.4) * SX;

      slide.addText(cleanText(s.title), {
        x: 0.8 * SX,
        y: 1.0 * SY,
        w: titleW,
        h: 0.95 * SY,
        fontSize: hasTitleImg ? pt(26, 22) : pt(32, 22),
        fontFace: 'Arial',
        color: C_WHITE,
        bold: true
      });

      if (s.subtitle) {
        slide.addText(cleanText(s.subtitle), {
          x: 0.8 * SX,
          y: 1.98 * SY,
          w: titleW,
          h: 0.65 * SY,
          fontSize: hasTitleImg ? pt(12.5, 19) : pt(15, 20),
          fontFace: 'Arial',
          color: 'FCD34D'
        });
      }

      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8 * SX,
        y: 2.75 * SY,
        w: titleW,
        h: 2.35 * SY,
        fill: { color: '172436' },
        line: { color: '2D4363', width: 1 },
        rectRadius: 0.08
      });

      slide.addText(
        isStrictU4
          ? [
              { text: 'Instructor: ', options: { fontSize: 18, color: '94A3B8', bold: true } },
              { text: 'Er. Saroj Chalise\n', options: { fontSize: 20, color: C_WHITE, bold: true } },
              { text: 'BE & ME Mechanical (IOE Pulchowk)\n', options: { fontSize: 18, color: 'E2E8F0' } },
              { text: 'Course: ', options: { fontSize: 18, color: '38BDF8', bold: true } },
              { text: 'MEC 232 (3-1-1) · 3 Credits · 45 Hrs · BE Mechanical', options: { fontSize: 18, color: 'E2E8F0' } }
            ]
          : [
              { text: 'Instructor:\n', options: { fontSize: 9.5, color: '94A3B8', bold: true } },
              { text: 'Er. Saroj Chalise\n', options: { fontSize: 15, color: C_WHITE, bold: true } },
              { text: 'BE Mechanical (IOE Pulchowk, 2014)  ·  ME Mechanical (IOE Pulchowk, 2019)\n', options: { fontSize: 10.5, color: 'E2E8F0' } },
              { text: '10+ Years in Hydropower Machinery, Automotive Testing & Engineering Pedagogy\n\n', options: { fontSize: 9.5, color: 'CBD5E1' } },
              { text: 'Course Specification:\n', options: { fontSize: 9.5, color: '38BDF8', bold: true } },
              { text: 'MEC 232 (3-1-1) · 3 Credits · 45 Hours · Full Marks: 100 · Pass Marks: 45\nNature: Theory & Practical · Level: Bachelor · Program: BE Mechanical', options: { fontSize: 9, color: 'E2E8F0' } }
            ],
        {
          x: 1.0 * SX,
          y: 2.88 * SY,
          w: titleW - 0.4 * SX,
          h: 2.1 * SY,
          fontFace: 'Arial',
          valign: 'middle'
        }
      );

      if (hasTitleImg && s.imageUrl) {
        try {
          const imgSource = await imageResolver(s.imageUrl);
          slide.addImage({
            ...imgSource,
            x: 6.25 * SX,
            y: 1.0 * SY,
            w: 3.0 * SX,
            h: 3.25 * SY,
            sizing: { type: 'contain', w: 3.0 * SX, h: 3.25 * SY }
          } as any);
          if (s.imageCaption) {
            slide.addText(cleanText(s.imageCaption), {
              x: 6.15 * SX,
              y: 4.35 * SY,
              w: 3.2 * SX,
              h: 0.9 * SY,
              fontSize: pt(8.5, 18),
              fontFace: 'Arial',
              color: 'CBD5E1',
              align: 'center',
              valign: 'top'
            });
          }
        } catch (e) {
          console.warn('Could not embed title image in pptx', e);
        }
      }
    }

    // -------------------------------------------------------------------------
    // 2. SECTION DIVIDER
    // -------------------------------------------------------------------------
    else if (s.type === 'section-divider') {
      slide.addText(s.sectionTag || 'SECTION', {
        x: 1.0 * SX,
        y: 1.15 * SY,
        w: 8.0 * SX,
        h: 0.4 * SY,
        fontSize: pt(12, 18),
        fontFace: 'Arial',
        color: '38BDF8',
        bold: true
      });

      slide.addText(cleanText(s.title), {
        x: 1.0 * SX,
        y: 1.65 * SY,
        w: 8.0 * SX,
        h: 1.1 * SY,
        fontSize: pt(26, 22),
        fontFace: 'Arial',
        color: C_WHITE,
        bold: true
      });

      if (s.subtitle) {
        slide.addText(cleanText(s.subtitle), {
          x: 1.0 * SX,
          y: 2.8 * SY,
          w: 8.0 * SX,
          h: 0.65 * SY,
          fontSize: pt(14, 20),
          fontFace: 'Arial',
          color: 'FCD34D'
        });
      }

      if (s.takeaway) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 1.0 * SX,
          y: 3.6 * SY,
          w: 8.0 * SX,
          h: 1.2 * SY,
          fill: { color: '172436' },
          line: { color: C_TEAL, width: 1.5 },
          rectRadius: 0.08
        });

        slide.addText(
          [
            { text: 'Core Pedagogical Objective:\n', options: { bold: true, color: '38BDF8', fontSize: pt(11, 18) } },
            { text: cleanText(s.takeaway), options: { color: 'E2E8F0', fontSize: pt(11.5, 19) } }
          ],
          {
            x: 1.2 * SX,
            y: 3.7 * SY,
            w: 7.6 * SX,
            h: 1.0 * SY,
            fontFace: 'Arial',
            valign: 'middle'
          }
        );
      }
    }

    // -------------------------------------------------------------------------
    // 3. FIGURE SLIDE (Vector SVG diagrams or Physical Photos)
    // -------------------------------------------------------------------------
    else if (s.type === 'figure' || s.figureKey || s.figureSvg) {
      slide.addText(s.sectionTag || 'TECHNICAL DIAGRAM', {
        x: 0.8 * SX,
        y: 0.35 * SY,
        w: 8.4 * SX,
        h: 0.25 * SY,
        fontSize: pt(10, 18),
        fontFace: 'Arial',
        color: C_TEAL,
        bold: true
      });

      slide.addText(cleanText(s.title), {
        x: 0.8 * SX,
        y: 0.60 * SY,
        w: 8.4 * SX,
        h: 0.45 * SY,
        fontSize: pt(20, 22),
        fontFace: 'Arial',
        color: C_NAVY,
        bold: true
      });

      const svgContent =
        (s.figureKey && figures[s.figureKey]?.svgContent) ||
        s.figureSvg ||
        '';

      let figTop = 1.08 * SY;
      let figH = 3.4 * SY;

      if (svgContent) {
        try {
          let imgData = '';
          if (svgRasterizer) {
            imgData = await svgRasterizer(svgContent);
          }
          if (!imgData) {
            imgData = svgToBase64(svgContent);
          }
          slide.addImage({
            data: imgData,
            x: 0.65 * SX,
            y: figTop,
            w: 8.7 * SX,
            h: figH,
            sizing: { type: 'contain', w: 8.7 * SX, h: figH }
          });
        } catch (e) {
          console.warn('Failed to embed SVG figure into PPTX', e);
        }
      } else if (s.imageUrl) {
        try {
          const imgSource = await imageResolver(s.imageUrl);
          slide.addImage({
            ...imgSource,
            x: 0.65 * SX,
            y: figTop,
            w: 8.7 * SX,
            h: figH,
            sizing: { type: 'contain', w: 8.7 * SX, h: figH }
          } as any);
        } catch (e) {
          console.warn('Failed to embed image into PPTX', e);
        }
      }

      // Equation Plaque on figure slide if present
      const figEq = s.formulaBlock?.equation || s.equation;
      if (figEq) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: 4.53 * SY,
          w: 8.4 * SX,
          h: 0.56 * SY,
          fill: { color: 'FFFFFF' },
          line: { color: C_TEAL, width: 1.2 },
          rectRadius: 0.06
        });

        slide.addText('Governing Formula:', {
          x: 1.0 * SX,
          y: 4.58 * SY,
          w: 2.0 * SX,
          h: 0.45 * SY,
          fontSize: pt(9.5, 18),
          fontFace: 'Arial',
          bold: true,
          color: C_TEAL
        });

        const placed = await addMathImageToSlide(
          slide,
          figEq,
          { x: 3.0 * SX, y: 4.56 * SY, w: 6.0 * SX, h: 0.5 * SY, align: 'center', colorHex: '#172B45', scaleMult: SY },
          mathRasterizer
        );
        if (!placed) {
          slide.addText(formatMathFormula(figEq), {
            x: 3.0 * SX,
            y: 4.58 * SY,
            w: 6.0 * SX,
            h: 0.45 * SY,
            bold: true,
            color: C_NAVY,
            fontSize: pt(11, 18),
            fontFace: 'Cambria Math'
          });
        }
      } else if (s.takeaway) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: 4.54 * SY,
          w: 8.4 * SX,
          h: 0.54 * SY,
          fill: { color: 'F1F5F9' },
          line: { color: C_TEAL, width: 1 },
          rectRadius: 0.05
        });

        slide.addText(
          [
            { text: 'Key Insight: ', options: { bold: true, color: C_TEAL, fontSize: pt(9.5, 18) } },
            { text: cleanText(s.takeaway), options: { color: C_NAVY, fontSize: pt(9.5, 18) } }
          ],
          {
            x: 0.95 * SX,
            y: 4.57 * SY,
            w: 8.1 * SX,
            h: 0.48 * SY,
            fontFace: 'Arial',
            valign: 'middle'
          }
        );
      }
    }

    // -------------------------------------------------------------------------
    // 4. DEDICATED FORMULA SLIDE (Publication-Grade MathJax Equation + Symbol Table)
    // -------------------------------------------------------------------------
    else if (s.type === 'formula') {
      slide.addText(s.sectionTag || 'MATHEMATICAL MODEL', {
        x: 0.8 * SX,
        y: 0.35 * SY,
        w: 8.4 * SX,
        h: 0.25 * SY,
        fontSize: pt(10, 18),
        fontFace: 'Arial',
        color: C_TEAL,
        bold: true
      });

      slide.addText(cleanText(s.title), {
        x: 0.8 * SX,
        y: 0.58 * SY,
        w: 8.4 * SX,
        h: 0.45 * SY,
        fontSize: pt(21, 22),
        fontFace: 'Arial',
        color: C_NAVY,
        bold: true
      });

      if (s.subtitle) {
        slide.addText(cleanText(s.subtitle), {
          x: 0.8 * SX,
          y: 1.04 * SY,
          w: 8.4 * SX,
          h: 0.28 * SY,
          fontSize: pt(11.5, 18),
          fontFace: 'Arial',
          color: C_MUTED
        });
      }

      const eqRaw = s.formulaBlock?.equation || s.equation || '';
      const formattedEq = formatMathFormula(eqRaw);
      const eqLabel = s.formulaBlock?.label || 'Governing Relationship';

      const hasFormulaImg = !!s.imageUrl;
      const fBoxW = (hasFormulaImg ? 5.15 : 8.4) * SX;
      const isTallMatrix = eqRaw.includes('\\begin{bmatrix}');
      const plaqueH = (isTallMatrix ? 1.26 : 0.98) * SY;
      const eqBoxH = (isTallMatrix ? 0.94 : 0.65) * SY;

      // Prominent Clean White Formula Plaque with Teal Border
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8 * SX,
        y: 1.36 * SY,
        w: fBoxW,
        h: plaqueH,
        fill: { color: C_WHITE },
        line: { color: C_TEAL, width: 1.75 },
        rectRadius: 0.08
      });

      slide.addText(eqLabel, {
        x: 0.95 * SX,
        y: 1.40 * SY,
        w: fBoxW - 0.3 * SX,
        h: 0.24 * SY,
        bold: true,
        color: C_TEAL,
        fontSize: pt(9.5, 18),
        fontFace: 'Arial',
        align: 'center'
      });

      const placedEq = await addMathImageToSlide(
        slide,
        eqRaw,
        {
          x: 0.95 * SX,
          y: 1.65 * SY,
          w: fBoxW - 0.3 * SX,
          h: eqBoxH,
          align: 'center',
          colorHex: '#172B45',
          display: true,
          scaleMult: SY
        },
        mathRasterizer
      );

      if (!placedEq) {
        slide.addText(formattedEq, {
          x: 0.95 * SX,
          y: 1.68 * SY,
          w: fBoxW - 0.3 * SX,
          h: eqBoxH - 0.05 * SY,
          bold: true,
          color: C_NAVY,
          fontSize: hasFormulaImg ? pt(13, 19) : pt(16, 20),
          fontFace: 'Cambria Math',
          align: 'center'
        });
      }

      let formulaNextTop = (isTallMatrix ? 2.70 : 2.42) * SY;

      // Symbol Breakdown Table
      const symbolList: FormulaSymbolItem[] = s.formulaBlock?.symbols || s.symbols || [];
      if (symbolList.length > 0) {
        const shownSyms = symbolList.slice(0, isStrictU4 ? 3 : 4);
        const tableRows: any[] = isStrictU4
          ? [
              [
                { text: 'Symbol', options: { bold: true, fill: { color: '147D8B' }, color: 'FFFFFF', fontSize: 18 } },
                { text: 'Parameter & Units', options: { bold: true, fill: { color: '147D8B' }, color: 'FFFFFF', fontSize: 18 } }
              ],
              ...shownSyms.map((sym) => [
                { text: formatMathFormula(sym.symbol), options: { bold: true, color: '147D8B', fontSize: 18, fontFace: 'Cambria Math' } },
                {
                  text: `${cleanText(sym.name)}${sym.unit ? ` [${formatMathFormula(sym.unit)}]` : ''}`,
                  options: { color: C_NAVY, fontSize: 18 }
                }
              ])
            ]
          : [
              [
                { text: 'Symbol', options: { bold: true, fill: { color: '147D8B' }, color: 'FFFFFF', fontSize: 10 } },
                { text: 'Parameter & Units', options: { bold: true, fill: { color: '147D8B' }, color: 'FFFFFF', fontSize: 10 } },
                { text: 'Physical Meaning', options: { bold: true, fill: { color: '147D8B' }, color: 'FFFFFF', fontSize: 10 } }
              ],
              ...shownSyms.map((sym) => [
                { text: formatMathFormula(sym.symbol), options: { bold: true, color: '147D8B', fontSize: 11, fontFace: 'Cambria Math' } },
                { text: `${cleanText(sym.name)} ${sym.unit ? `[${formatMathFormula(sym.unit)}]` : ''}`, options: { bold: true, color: C_NAVY, fontSize: 9.5 } },
                { text: cleanText(sym.description || ''), options: { color: C_SLATE, fontSize: 9.5 } }
              ])
            ];

        slide.addTable(tableRows, {
          x: 0.8 * SX,
          y: formulaNextTop,
          w: fBoxW,
          colW: isStrictU4
            ? [fBoxW * 0.26, fBoxW * 0.74]
            : hasFormulaImg
            ? [0.9, 1.85, 2.2]
            : [1.2, 2.6, 4.6],
          border: { type: 'solid', pt: 0.5, color: 'CBD5E1' }
        });

        const tableAdvance = isStrictU4
          ? (0.36 + shownSyms.length * 0.36) * SY
          : s.bullets && s.bullets.length > 2
          ? Math.min(1.05, 0.25 + shownSyms.length * 0.24)
          : 1.25;
        formulaNextTop += tableAdvance;
      }

      // Accompanying Side Image
      if (hasFormulaImg && s.imageUrl) {
        try {
          const imgSource = await imageResolver(s.imageUrl);
          slide.addImage({
            ...imgSource,
            x: 6.15 * SX,
            y: 1.38 * SY,
            w: 3.05 * SX,
            h: 2.9 * SY,
            sizing: { type: 'contain', w: 3.05 * SX, h: 2.9 * SY }
          } as any);
          if (s.imageCaption) {
            slide.addText(cleanText(s.imageCaption), {
              x: 6.15 * SX,
              y: 4.35 * SY,
              w: 3.05 * SX,
              h: 0.75 * SY,
              fontSize: pt(8.5, 18),
              fontFace: 'Arial',
              color: C_MUTED,
              align: 'center'
            });
          }
        } catch (e) {
          console.warn('Failed to embed formula side image', e);
        }
      }

      // Bullets (if space permits)
      if (s.bullets && s.bullets.length > 0 && formulaNextTop < 4.45 * SY) {
        const bulletRuns: any[] = [];
        const maxFormulaBullets = isStrictU4 ? 2 : s.bullets.length > 2 ? 5 : 2;
        const bFontSize = pt(s.bullets.length <= 2 ? 11.5 : s.bullets.length <= 4 ? 10.2 : 9, 18);
        s.bullets.slice(0, maxFormulaBullets).forEach((item) => {
          const { lead, body } = parseBulletParts(item);
          if (lead) {
            bulletRuns.push({ text: `• ${lead} `, options: { bold: true, color: C_NAVY, fontSize: bFontSize } });
            bulletRuns.push({ text: `${body}\n`, options: { color: C_SLATE, fontSize: bFontSize } });
          } else {
            bulletRuns.push({ text: `• ${body}\n`, options: { color: C_SLATE, fontSize: bFontSize } });
          }
        });

        slide.addText(bulletRuns, {
          x: 0.8 * SX,
          y: formulaNextTop,
          w: fBoxW,
          h: Math.max(0.65 * SY, 4.5 * SY - formulaNextTop)
        });
      }

      // Takeaway
      if (s.takeaway) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: 4.55 * SY,
          w: fBoxW,
          h: 0.54 * SY,
          fill: { color: 'F1F5F9' },
          line: { color: C_TEAL, width: 1 },
          rectRadius: 0.05
        });

        slide.addText(
          [
            { text: 'Key Takeaway: ', options: { bold: true, color: C_TEAL, fontSize: pt(10, 18) } },
            { text: cleanText(s.takeaway), options: { color: C_NAVY, fontSize: pt(10, 18) } }
          ],
          {
            x: 0.95 * SX,
            y: 4.58 * SY,
            w: fBoxW - 0.3 * SX,
            h: 0.48 * SY,
            fontFace: 'Arial',
            valign: 'middle'
          }
        );
      }
    }

    // -------------------------------------------------------------------------
    // 5. ROADMAP SLIDE
    // -------------------------------------------------------------------------
    else if (s.type === 'roadmap' && s.columns) {
      slide.addText(s.sectionTag || 'CURRICULUM ROADMAP', {
        x: 0.8 * SX,
        y: 0.40 * SY,
        w: 8.4 * SX,
        h: 0.28 * SY,
        fontSize: pt(10, 18),
        fontFace: 'Arial',
        color: C_TEAL,
        bold: true
      });

      slide.addText(cleanText(s.title), {
        x: 0.8 * SX,
        y: 0.68 * SY,
        w: 8.4 * SX,
        h: 0.5 * SY,
        fontSize: pt(22, 22),
        fontFace: 'Arial',
        color: C_NAVY,
        bold: true
      });

      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8 * SX,
        y: 1.35 * SY,
        w: 4.05 * SX,
        h: 3.65 * SY,
        fill: { color: C_WHITE },
        line: { color: C_BORDER, width: 1 },
        rectRadius: 0.08
      });

      const leftItems = s.columns.left.map((item) => ({
        text: `• ${cleanText(item)}\n`,
        options: { fontSize: pt(11, 18), color: C_NAVY, fontFace: 'Arial' }
      }));
      slide.addText(leftItems, {
        x: 0.95 * SX,
        y: 1.48 * SY,
        w: 3.75 * SX,
        h: 3.4 * SY,
        valign: 'top'
      });

      slide.addShape(pptx.ShapeType.roundRect, {
        x: 5.15 * SX,
        y: 1.35 * SY,
        w: 4.05 * SX,
        h: 3.65 * SY,
        fill: { color: C_WHITE },
        line: { color: C_BORDER, width: 1 },
        rectRadius: 0.08
      });

      const rightItems = s.columns.right.map((item) => ({
        text: `• ${cleanText(item)}\n`,
        options: { fontSize: pt(11, 18), color: C_NAVY, fontFace: 'Arial' }
      }));
      slide.addText(rightItems, {
        x: 5.3 * SX,
        y: 1.48 * SY,
        w: 3.75 * SX,
        h: 3.4 * SY,
        valign: 'top'
      });
    }

    // -------------------------------------------------------------------------
    // 6. MASTER FORMULA SHEET SLIDE (Review slides containing $$...$$ bullets)
    // -------------------------------------------------------------------------
    else if (
      s.type === 'review' &&
      s.bullets &&
      s.bullets.some((b) => b.includes('$$') || b.includes('\\frac') || b.includes('\\sqrt'))
    ) {
      slide.addText(s.sectionTag || 'FORMULA REFERENCE', {
        x: 0.8 * SX,
        y: 0.4 * SY,
        w: 8.4 * SX,
        h: 0.25 * SY,
        fontSize: pt(10, 18),
        fontFace: 'Arial',
        color: C_TEAL,
        bold: true
      });

      slide.addText(cleanText(s.title), {
        x: 0.8 * SX,
        y: 0.64 * SY,
        w: 8.4 * SX,
        h: 0.48 * SY,
        fontSize: pt(21, 22),
        fontFace: 'Arial',
        color: C_NAVY,
        bold: true
      });

      const formulaRows = s.bullets.slice(0, isStrictU4 ? 6 : 12);
      const startY = 1.15 * SY;
      const availH = 3.96 * SY;
      const rowH = Math.min(0.65 * SY, availH / formulaRows.length);

      for (let r = 0; r < formulaRows.length; r++) {
        const rawLine = formulaRows[r];
        const yPos = startY + r * rowH;

        let label = '';
        let latex = '';
        const colonIdx = rawLine.indexOf(':');
        if (colonIdx !== -1) {
          label = cleanText(rawLine.slice(0, colonIdx).replace(/\*\*/g, ''));
          latex = rawLine.slice(colonIdx + 1).replace(/^\*\*+\s*/, '').trim();
        } else {
          label = `Equation ${r + 1}`;
          latex = rawLine.trim();
        }

        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: yPos + 0.015 * SY,
          w: 8.4 * SX,
          h: rowH - 0.04 * SY,
          fill: { color: C_WHITE },
          line: { color: C_BORDER, width: 0.75 },
          rectRadius: 0.05
        });

        slide.addText(label, {
          x: 0.95 * SX,
          y: yPos + 0.03 * SY,
          w: 3.1 * SX,
          h: rowH - 0.06 * SY,
          fontSize: pt(formulaRows.length > 9 ? 9.5 : 10.5, 18),
          fontFace: 'Arial',
          bold: true,
          color: C_NAVY,
          valign: 'middle'
        });

        const placed = await addMathImageToSlide(
          slide,
          latex,
          {
            x: 4.1 * SX,
            y: yPos + 0.04 * SY,
            w: 4.95 * SX,
            h: rowH - 0.08 * SY,
            align: 'left',
            colorHex: '#147D8B',
            display: true,
            maxHeightInches: rowH - 0.1 * SY,
            scaleMult: SY
          },
          mathRasterizer
        );

        if (!placed) {
          slide.addText(formatMathFormula(latex), {
            x: 4.1 * SX,
            y: yPos + 0.05 * SY,
            w: 4.95 * SX,
            h: rowH - 0.1 * SY,
            fontSize: pt(10, 18),
            fontFace: 'Cambria Math',
            bold: true,
            color: C_TEAL,
            valign: 'middle'
          });
        }
      }
    }

    // -------------------------------------------------------------------------
    // 7. WORKED NUMERICAL EXAMPLE SLIDE (Crisp Step Cards with LaTeX Equations)
    // -------------------------------------------------------------------------
    else if (s.workedExample) {
      slide.addText(s.sectionTag || 'WORKED NUMERICAL', {
        x: 0.8 * SX,
        y: 0.36 * SY,
        w: 8.4 * SX,
        h: 0.22 * SY,
        fontSize: pt(9.5, 18),
        fontFace: 'Arial',
        color: C_AMBER,
        bold: true
      });

      slide.addText(cleanText(s.title), {
        x: 0.8 * SX,
        y: 0.56 * SY,
        w: 8.4 * SX,
        h: 0.44 * SY,
        fontSize: pt(19.5, 22),
        fontFace: 'Arial',
        color: C_NAVY,
        bold: true
      });

      const hasImg = !!s.imageUrl;
      const contentW = (hasImg ? 5.6 : 8.4) * SX;

      // Problem Statement Strip
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8 * SX,
        y: 1.04 * SY,
        w: contentW,
        h: 0.72 * SY,
        fill: { color: 'FFFBEB' },
        line: { color: 'FCD34D', width: 1 },
        rectRadius: 0.06
      });

      slide.addText(
        [
          { text: 'Problem: ', options: { bold: true, color: C_AMBER, fontSize: pt(10.5, 18) } },
          { text: cleanText(s.workedExample.problem), options: { color: C_NAVY, fontSize: pt(10, 18) } }
        ],
        {
          x: 0.92 * SX,
          y: 1.07 * SY,
          w: contentW - 0.24 * SX,
          h: 0.66 * SY,
          fontFace: 'Arial',
          valign: 'middle'
        }
      );

      const steps = s.workedExample.steps.slice(0, 4);
      const stepsStartY = 1.84 * SY;
      const stepsAvailH = 2.68 * SY;
      const stepH = stepsAvailH / steps.length;

      for (let idx = 0; idx < steps.length; idx++) {
        const st = steps[idx];
        const sy = stepsStartY + idx * stepH;

        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: sy,
          w: contentW,
          h: stepH - 0.05 * SY,
          fill: { color: C_WHITE },
          line: { color: C_BORDER, width: 0.8 },
          rectRadius: 0.05
        });

        slide.addText(
          [
            { text: `Step ${st.stepNumber}: ${cleanText(st.title)}`, options: { bold: true, color: C_NAVY, fontSize: pt(9.8, 18) } },
            { text: ` — ${cleanText(st.explanation)}`, options: { color: C_SLATE, fontSize: pt(9.2, 18) } }
          ],
          {
            x: 0.92 * SX,
            y: sy + 0.02 * SY,
            w: contentW - 0.24 * SX,
            h: 0.26 * SY,
            fontFace: 'Arial'
          }
        );

        if (st.math) {
          const mathY = sy + 0.27 * SY;
          const mathH = Math.max(0.26 * SY, stepH - 0.34 * SY);
          const placed = await addMathImageToSlide(
            slide,
            st.math,
            {
              x: 0.98 * SX,
              y: mathY,
              w: contentW - 0.36 * SX,
              h: mathH,
              align: 'left',
              colorHex: '#147D8B',
              display: true,
              maxHeightInches: Math.min(0.42 * SY, mathH),
              scaleMult: SY
            },
            mathRasterizer
          );
          if (!placed) {
            slide.addText(formatMathFormula(st.math), {
              x: 0.98 * SX,
              y: mathY,
              w: contentW - 0.36 * SX,
              h: mathH,
              bold: true,
              color: C_TEAL,
              fontSize: pt(10.5, 18),
              fontFace: 'Cambria Math'
            });
          }
        }
      }

      // Final Answer Banner
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.8 * SX,
        y: 4.58 * SY,
        w: contentW,
        h: 0.48 * SY,
        fill: { color: 'ECFDF5' },
        line: { color: '16A34A', width: 1.2 },
        rectRadius: 0.06
      });

      slide.addText(
        [
          { text: 'Final Answer: ', options: { bold: true, color: '15803D', fontSize: pt(11, 18) } },
          { text: formatMathFormula(s.workedExample.finalAnswer), options: { bold: true, color: '14532D', fontSize: pt(11, 18), fontFace: 'Cambria Math' } }
        ],
        {
          x: 0.95 * SX,
          y: 4.62 * SY,
          w: contentW - 0.3 * SX,
          h: 0.4 * SY,
          fontFace: 'Arial',
          valign: 'middle'
        }
      );

      if (hasImg && s.imageUrl) {
        try {
          const imgSource = await imageResolver(s.imageUrl);
          slide.addImage({
            ...imgSource,
            x: 6.55 * SX,
            y: 1.15 * SY,
            w: 2.65 * SX,
            h: 3.25 * SY,
            sizing: { type: 'contain', w: 2.65 * SX, h: 3.25 * SY }
          } as any);
          if (s.imageCaption) {
            slide.addText(cleanText(s.imageCaption), {
              x: 6.55 * SX,
              y: 4.5 * SY,
              w: 2.65 * SX,
              h: 0.55 * SY,
              fontSize: pt(8, 18),
              fontFace: 'Arial',
              color: C_MUTED,
              align: 'center'
            });
          }
        } catch (e) {
          console.warn('Could not embed worked-example side image', e);
        }
      }
    }

    // -------------------------------------------------------------------------
    // 8. STANDARD CONTENT / CONCEPT / DEFINITION / QUIZ / TYPES / PROS-CONS / SIM
    // -------------------------------------------------------------------------
    else {
      slide.addText(s.sectionTag || 'LECTURE SLIDE', {
        x: 0.8 * SX,
        y: 0.36 * SY,
        w: 8.4 * SX,
        h: 0.25 * SY,
        fontSize: pt(10, 18),
        fontFace: 'Arial',
        color: C_TEAL,
        bold: true
      });

      slide.addText(cleanText(s.title), {
        x: 0.8 * SX,
        y: 0.60 * SY,
        w: 8.4 * SX,
        h: 0.48 * SY,
        fontSize: pt(21, 22),
        fontFace: 'Arial',
        color: C_NAVY,
        bold: true
      });

      if (s.subtitle) {
        slide.addText(cleanText(s.subtitle), {
          x: 0.8 * SX,
          y: 1.09 * SY,
          w: 8.4 * SX,
          h: 0.32 * SY,
          fontSize: pt(12, 18),
          fontFace: 'Arial',
          color: C_MUTED
        });
      }

      let contentTop = (s.subtitle ? 1.48 : 1.25) * SY;
      const hasImg = !!s.imageUrl;
      const textW = (hasImg ? 5.05 : 8.4) * SX;

      // Simulation Badge Banner for PPTX offline decks
      if (s.type === 'simulation') {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: contentTop,
          w: textW,
          h: 0.62 * SY,
          fill: { color: 'EFF6FF' },
          line: { color: '2563EB', width: 1.5 },
          rectRadius: 0.08
        });
        slide.addText(
          'Interactive Physics Lab: Open the live web presentation to run sliders & visual controls.',
          {
            x: 0.95 * SX,
            y: contentTop + 0.05 * SY,
            w: textW - 0.3 * SX,
            h: 0.52 * SY,
            fontSize: pt(12, 18),
            fontFace: 'Arial',
            bold: true,
            color: '1E40AF',
            valign: 'middle'
          }
        );
        contentTop += 0.74 * SY;
      }

      // Inline Formula Box if present on concept slide
      const inlineEq = s.formulaBlock?.equation || s.equation;
      if (inlineEq) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: contentTop,
          w: textW,
          h: 0.72 * SY,
          fill: { color: C_WHITE },
          line: { color: 'CBD5E1', width: 1.2 },
          rectRadius: 0.06
        });

        const placedInline = await addMathImageToSlide(
          slide,
          inlineEq,
          {
            x: 0.95 * SX,
            y: contentTop + 0.05 * SY,
            w: textW - 0.3 * SX,
            h: 0.62 * SY,
            align: 'center',
            colorHex: '#172B45',
            display: true,
            scaleMult: SY
          },
          mathRasterizer
        );

        if (!placedInline) {
          slide.addText(formatMathFormula(inlineEq), {
            x: 0.95 * SX,
            y: contentTop + 0.08 * SY,
            w: textW - 0.3 * SX,
            h: 0.56 * SY,
            fontSize: pt(13, 19),
            fontFace: 'Cambria Math',
            color: C_NAVY,
            bold: true,
            align: 'center'
          });
        }

        contentTop += 0.82 * SY;
      }

      // Definition Block
      if (s.definition) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: contentTop,
          w: textW,
          h: 1.45 * SY,
          fill: { color: C_WHITE },
          line: { color: C_TEAL, width: 2 },
          rectRadius: 0.08
        });

        slide.addText(
          [
            { text: `Term: ${s.definition.term}\n`, options: { bold: true, fontSize: pt(14.5, 20), color: C_TEAL } },
            { text: `"${cleanText(s.definition.formalDefinition || s.definition.formalText || '')}"\n`, options: { italic: true, fontSize: pt(12, 18), color: C_NAVY } },
            ...(s.definition.standardReference ? [{ text: `${s.definition.standardReference}`, options: { fontSize: pt(9.5, 18), color: C_MUTED } }] : [])
          ],
          {
            x: 0.95 * SX,
            y: contentTop + 0.06 * SY,
            w: textW - 0.3 * SX,
            h: 1.32 * SY,
            fontFace: 'Arial',
            valign: 'middle'
          }
        );

        contentTop += 1.54 * SY;

        if (s.definition.operationalMeaning) {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: 0.8 * SX,
            y: contentTop,
            w: textW,
            h: 1.42 * SY,
            fill: { color: 'F8FAFC' },
            line: { color: C_BORDER, width: 1 },
            rectRadius: 0.06
          });
          slide.addText(
            [
              { text: 'Operational Steps:\n', options: { bold: true, fontSize: pt(10.5, 18), color: C_NAVY } },
              { text: cleanText(s.definition.operationalMeaning), options: { fontSize: pt(10.2, 18), color: C_SLATE } }
            ],
            {
              x: 0.95 * SX,
              y: contentTop + 0.06 * SY,
              w: textW - 0.3 * SX,
              h: 1.3 * SY,
              fontFace: 'Arial',
              valign: 'middle'
            }
          );
          contentTop += 1.5 * SY;
        }

        if (s.definition.keyImplication && contentTop < 4.55 * SY) {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: 0.8 * SX,
            y: 4.55 * SY,
            w: textW,
            h: 0.54 * SY,
            fill: { color: 'F1F5F9' },
            line: { color: C_TEAL, width: 1 },
            rectRadius: 0.06
          });
          slide.addText(
            [
              { text: 'Key Intuition: ', options: { bold: true, color: C_TEAL, fontSize: pt(9, 18) } },
              { text: cleanText(s.definition.keyImplication), options: { color: C_NAVY, fontSize: pt(9, 18) } }
            ],
            {
              x: 0.95 * SX,
              y: 4.58 * SY,
              w: textW - 0.3 * SX,
              h: 0.48 * SY,
              fontFace: 'Arial',
              valign: 'middle'
            }
          );
        }
      }

      // Types Grid (supports 2, 3 side-by-side, or 2x2 grid)
      if (s.typesGrid && s.typesGrid.length > 0) {
        const items = s.typesGrid.slice(0, 4);
        const cols = items.length <= 3 ? items.length : 2;
        const gapX = 0.16 * SX;
        const cardW = (textW - (cols - 1) * gapX) / cols;
        const rows = Math.ceil(items.length / cols);
        const cardH = Math.min(2.95 * SY, (4.48 * SY - contentTop) / rows - 0.06 * SY);

        items.forEach((t, idx) => {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const cx = 0.8 * SX + c * (cardW + gapX);
          const cy = contentTop + r * (cardH + 0.1 * SY);

          slide.addShape(pptx.ShapeType.roundRect, {
            x: cx,
            y: cy,
            w: cardW,
            h: cardH,
            fill: { color: C_WHITE },
            line: { color: C_TEAL, width: 1.2 },
            rectRadius: 0.06
          });

          slide.addText(
            [
              { text: `${formatMathFormula(cleanText(t.typeName))}\n`, options: { bold: true, color: C_TEAL, fontSize: pt(cols === 3 ? 10.5 : 11, 20) } },
              { text: `${formatMathFormula(cleanText(t.description))}\n`, options: { color: C_SLATE, fontSize: pt(cols === 3 ? 8.5 : 9, 18) } },
              ...(t.keyFeature ? [{ text: `Mechanism: ${formatMathFormula(cleanText(t.keyFeature))}\n`, options: { bold: true, color: C_NAVY, fontSize: pt(8, 18) } }] : []),
              { text: `Ex: ${formatMathFormula(cleanText(t.example))}`, options: { italic: true, color: C_MUTED, fontSize: pt(8, 18) } }
            ],
            {
              x: cx + 0.1 * SX,
              y: cy + 0.08 * SY,
              w: cardW - 0.2 * SX,
              h: cardH - 0.16 * SY,
              fontFace: 'Arial',
              valign: 'top'
            }
          );
        });
        contentTop += rows * (cardH + 0.1 * SY);
      }

      // Physical Analogy Block
      if (s.analogy) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: contentTop,
          w: textW,
          h: 2.85 * SY,
          fill: { color: 'FFFBEB' },
          line: { color: C_AMBER, width: 1.5 },
          rectRadius: 0.08
        });

        slide.addText(
          [
            { text: `Mental Model: ${cleanText(s.analogy.everydayConcept)}\n\n`, options: { bold: true, color: C_AMBER, fontSize: pt(11.5, 20) } },
            { text: 'Engineering Mapping: ', options: { bold: true, color: C_NAVY, fontSize: pt(9.8, 18) } },
            { text: `${cleanText(s.analogy.technicalMapping)}\n\n`, options: { color: C_SLATE, fontSize: pt(9.8, 18) } },
            { text: 'Why It Works: ', options: { bold: true, color: '15803D', fontSize: pt(9.8, 18) } },
            { text: `${cleanText(s.analogy.whyItWorks)}\n\n`, options: { color: C_SLATE, fontSize: pt(9.8, 18) } },
            { text: 'Limit of Analogy: ', options: { bold: true, color: 'B91C1C', fontSize: pt(9.2, 18) } },
            { text: cleanText(s.analogy.limitsOfAnalogy), options: { color: C_MUTED, fontSize: pt(9.2, 18) } }
          ],
          {
            x: 0.98 * SX,
            y: contentTop + 0.12 * SY,
            w: textW - 0.36 * SX,
            h: 2.6 * SY,
            fontFace: 'Arial'
          }
        );
        contentTop += 2.95 * SY;
      }

      // Pros-Cons Trade-off Columns
      if (s.prosCons) {
        const colW = (textW - 0.25 * SX) / 2;
        const colH = 2.85 * SY;

        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: contentTop,
          w: colW,
          h: colH,
          fill: { color: 'F0FDF4' },
          line: { color: '16A34A', width: 1.2 },
          rectRadius: 0.08
        });
        slide.addText(
          [
            { text: 'Advantages / Strengths\n\n', options: { bold: true, color: '15803D', fontSize: pt(11, 20) } },
            ...s.prosCons.advantages.slice(0, 4).map((a) => ({
              text: `✓ ${cleanText(a)}\n\n`,
              options: { color: C_SLATE, fontSize: pt(9.2, 18) }
            }))
          ],
          { x: 0.95 * SX, y: contentTop + 0.1 * SY, w: colW - 0.3 * SX, h: colH - 0.2 * SY, fontFace: 'Arial' }
        );

        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX + colW + 0.25 * SX,
          y: contentTop,
          w: colW,
          h: colH,
          fill: { color: 'FEF2F2' },
          line: { color: 'DC2626', width: 1.2 },
          rectRadius: 0.08
        });
        slide.addText(
          [
            { text: 'Limitations / Trade-offs\n\n', options: { bold: true, color: 'B91C1C', fontSize: pt(11, 20) } },
            ...s.prosCons.disadvantages.slice(0, 4).map((d) => ({
              text: `✕ ${cleanText(d)}\n\n`,
              options: { color: C_SLATE, fontSize: pt(9.2, 18) }
            }))
          ],
          { x: 0.95 * SX + colW + 0.25 * SX, y: contentTop + 0.1 * SY, w: colW - 0.3 * SX, h: colH - 0.2 * SY, fontFace: 'Arial' }
        );
        contentTop += colH + 0.1 * SY;
      }

      // Structured Comparison / Difference Table
      if (s.comparisonTable) {
        const headers = s.comparisonTable.headers;
        const isFourCol = headers.length === 4;
        const rows: any[] = [
          headers.map((h, hIdx) => ({
            text: formatMathFormula(cleanText(h)),
            options: {
              bold: true,
              fill: {
                color:
                  hIdx === 0
                    ? '0F172A'
                    : hIdx === headers.length - 1
                    ? '065F46'
                    : hIdx === 1 && !isFourCol
                    ? '9F1239'
                    : '1E3A8A'
              },
              color: 'FFFFFF',
              fontSize: pt(10.5, 18),
              valign: 'middle'
            }
          })),
          ...s.comparisonTable.rows.map((r, rIdx) =>
            r.map((cell, cIdx) => ({
              text: formatMathFormula(cleanText(cell)),
              options: {
                bold: cIdx === 0,
                fill: { color: rIdx % 2 === 0 ? 'FFFFFF' : 'F8FAFC' },
                color: cIdx === 0 ? C_NAVY : C_SLATE,
                fontSize: pt(isFourCol ? 9.5 : 10.2, 18),
                valign: 'middle'
              }
            }))
          )
        ];

        const colW =
          headers.length === 3
            ? [1.85 * SX, 3.275 * SX, 3.275 * SX]
            : headers.length === 4
            ? [1.50 * SX, 2.30 * SX, 2.30 * SX, 2.30 * SX]
            : headers.map(() => textW / headers.length);
        slide.addTable(rows, {
          x: 0.8 * SX,
          y: contentTop,
          w: textW,
          colW,
          border: { type: 'solid', pt: 0.6, color: 'CBD5E1' }
        });

        contentTop += (s.comparisonTable.rows.length <= 4 ? 2.65 : 3.05) * SY;
        if (s.comparisonTable.verdict) {
          slide.addShape(pptx.ShapeType.roundRect, {
            x: 0.8 * SX,
            y: Math.min(contentTop, 4.52 * SY),
            w: textW,
            h: 0.54 * SY,
            fill: { color: 'EEF2FF' },
            line: { color: '6366F1', width: 1 },
            rectRadius: 0.06
          });
          slide.addText(`Key Rule: ${formatMathFormula(cleanText(s.comparisonTable.verdict))}`, {
            x: 0.95 * SX,
            y: Math.min(contentTop, 4.52 * SY) + 0.05 * SY,
            w: textW - 0.3 * SX,
            h: 0.44 * SY,
            fontSize: pt(9.8, 18),
            bold: true,
            color: '312E81',
            fontFace: 'Arial',
            valign: 'middle'
          });
          contentTop = 5.1 * SY;
        }
      }

      // Quiz Slide
      if (s.quiz) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: contentTop,
          w: textW,
          h: 2.95 * SY,
          fill: { color: C_WHITE },
          line: { color: C_TEAL, width: 1.5 },
          rectRadius: 0.08
        });

        const quizRuns: any[] = [
          { text: `Question: ${cleanText(s.quiz.question)}\n\n`, options: { bold: true, color: C_NAVY, fontSize: pt(12.5, 20) } }
        ];
        s.quiz.options.forEach((opt, idx) => {
          const letter = String.fromCharCode(65 + idx);
          const isCorrect = idx === s.quiz!.correctIndex;
          quizRuns.push({
            text: `${letter}. ${cleanText(opt)}${isCorrect ? '   ✓ [Correct]' : ''}\n`,
            options: {
              bold: isCorrect,
              color: isCorrect ? '15803D' : C_SLATE,
              fontSize: pt(11.5, 18)
            }
          });
        });
        quizRuns.push({
          text: `\nExplanation: ${cleanText(s.quiz.explanation)}`,
          options: { italic: true, color: C_TEAL, fontSize: pt(10.2, 18) }
        });

        slide.addText(quizRuns, {
          x: 0.98 * SX,
          y: contentTop + 0.1 * SY,
          w: textW - 0.36 * SX,
          h: 2.75 * SY,
          fontFace: 'Arial',
          valign: 'top'
        });
        contentTop += 3.0 * SY;
      }

      // Bullets
      if (s.bullets && s.bullets.length > 0) {
        const bulletRuns: any[] = [];
        const maxBullets = hasImg ? 4 : 6;
        const bulletFontPt = hasImg ? pt(11, 18) : s.bullets.length <= 4 ? pt(13, 19) : pt(11.5, 18);

        for (let b = 0; b < Math.min(s.bullets.length, maxBullets); b++) {
          const item = s.bullets[b];
          const { lead, body } = parseBulletParts(item);

          if (lead) {
            bulletRuns.push({ text: `• ${lead}: `, options: { bold: true, color: C_NAVY, fontSize: bulletFontPt, fontFace: 'Arial' } });
            bulletRuns.push({ text: `${body}\n`, options: { bold: false, color: C_SLATE, fontSize: bulletFontPt, fontFace: 'Arial' } });
          } else {
            bulletRuns.push({ text: `• ${body}\n`, options: { color: C_SLATE, fontSize: bulletFontPt, fontFace: 'Arial' } });
          }
        }

        const boxH = Math.min(2.95 * SY, 4.5 * SY - contentTop);
        if (boxH > 0.3 * SY) {
          slide.addText(bulletRuns, {
            x: 0.8 * SX,
            y: contentTop,
            w: textW,
            h: boxH,
            valign: 'top'
          });
          contentTop += boxH;
        }
      }

      // Accompanying Side Image
      if (hasImg && s.imageUrl) {
        try {
          const imgSource = await imageResolver(s.imageUrl);
          slide.addImage({
            ...imgSource,
            x: 6.1 * SX,
            y: 1.35 * SY,
            w: 3.1 * SX,
            h: 2.95 * SY,
            sizing: { type: 'contain', w: 3.1 * SX, h: 2.95 * SY }
          } as any);
          if (s.imageCaption) {
            slide.addText(cleanText(s.imageCaption), {
              x: 6.1 * SX,
              y: 4.38 * SY,
              w: 3.1 * SX,
              h: 0.72 * SY,
              fontSize: pt(8.5, 18),
              fontFace: 'Arial',
              color: C_MUTED,
              align: 'center'
            });
          }
        } catch (e) {
          console.warn('Could not embed side image into PPTX', e);
        }
      }

      // Takeaway Callout (if space permits)
      if (s.takeaway && contentTop < 4.65 * SY) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: 0.8 * SX,
          y: 4.54 * SY,
          w: textW,
          h: 0.56 * SY,
          fill: { color: 'F1F5F9' },
          line: { color: C_TEAL, width: 1 },
          rectRadius: 0.06
        });

        slide.addText(
          [
            { text: 'Key Takeaway: ', options: { bold: true, color: C_TEAL, fontSize: pt(10, 18) } },
            { text: cleanText(s.takeaway), options: { color: C_NAVY, fontSize: pt(10, 18) } }
          ],
          {
            x: 0.95 * SX,
            y: 4.57 * SY,
            w: textW - 0.3 * SX,
            h: 0.5 * SY,
            fontFace: 'Arial',
            valign: 'middle'
          }
        );
      }
    }
  }

  // Save/Download presentation file
  const filename = `${chapter.id.toUpperCase()}_${chapter.title.replace(/[^a-zA-Z0-9]/g, '_')}.pptx`;
  if (typeof window !== 'undefined') {
    await pptx.writeFile({ fileName: filename });
  } else {
    return pptx.write({ outputType: 'nodebuffer' }) as Promise<any>;
  }
}
