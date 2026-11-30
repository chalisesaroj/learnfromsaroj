/**
 * CLI script to validate Unit 3 slides and generate ONLY Unit3_Strain_Gauges.pptx
 * (leaves Unit 1 & Unit 2 PPTX artifacts untouched).
 * Run with: npx tsx scripts/generate_unit3_pptx.ts
 */

import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';
import { CHAPTERS } from '../src/data/chaptersData';
import { UNIT3_SLIDES_DATA } from '../src/data/strainGaugeUnit3Content';
import { SVG_FIGURES_UNIT3 } from '../src/data/svgAssetsUnit3';
import { exportChapterToPptx, MathPngResult } from '../src/utils/pptxExport';
import { latexToSvgWithMetrics } from '../src/utils/mathSvg';

function nodeImageResolver(rawPath: string): { path?: string; data?: string } {
  if (!rawPath) return {};
  if (rawPath.startsWith('data:')) return { data: rawPath };

  const clean = rawPath.startsWith('/') ? rawPath.slice(1) : rawPath;
  let full = path.resolve('public', clean);
  if (!fs.existsSync(full)) {
    full = path.resolve(clean);
  }

  if (fs.existsSync(full)) {
    const ext = path.extname(full).toLowerCase().replace('.', '');
    const mime = ext === 'png' ? 'image/png' : ext === 'svg' ? 'image/svg+xml' : 'image/jpeg';
    const b64 = fs.readFileSync(full).toString('base64');
    return { data: `data:${mime};base64,${b64}` };
  }

  throw new Error(`Image not found on disk: ${rawPath} -> ${full}`);
}

function nodeSvgRasterizer(svg: string): string {
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 2880 },
    shapeRendering: 2,
    textRendering: 1,
    font: {
      serifFamily: 'Liberation Serif',
      defaultFontFamily: 'Liberation Serif',
      loadSystemFonts: true
    }
  });
  const pngBuffer = resvg.render().asPng();
  return 'data:image/png;base64,' + pngBuffer.toString('base64');
}

const nodeMathCache = new Map<string, MathPngResult>();

function nodeMathRasterizer(
  rawLatex: string,
  display = true,
  colorHex = '#172B45'
): MathPngResult | null {
  const key = `${rawLatex}_${display}_${colorHex}`;
  if (nodeMathCache.has(key)) return nodeMathCache.get(key)!;

  try {
    const metrics = latexToSvgWithMetrics(rawLatex, display, colorHex, 360);
    if (!metrics) return null;

    const resvg = new Resvg(metrics.svg, {
      fitTo: { mode: 'height', value: 360 },
      shapeRendering: 2
    });
    const pngBuffer = resvg.render().asPng();
    const res: MathPngResult = {
      data: 'data:image/png;base64,' + pngBuffer.toString('base64'),
      aspect: metrics.aspect,
      viewBoxHeight: metrics.viewBoxHeight
    };
    nodeMathCache.set(key, res);
    return res;
  } catch (e: any) {
    console.warn('[Node Math Rasterizer] Fallback for formula:', rawLatex.slice(0, 40), e?.message || e);
    return null;
  }
}

function validateUnit3Slides() {
  const errors: string[] = [];
  if (UNIT3_SLIDES_DATA.length !== 57) {
    errors.push(`Expected 57 slides, got ${UNIT3_SLIDES_DATA.length}`);
  }
  UNIT3_SLIDES_DATA.forEach((s, idx) => {
    const expectedId = idx + 1;
    if (s.id !== expectedId) {
      errors.push(`Slide index ${idx} has id ${s.id}, expected ${expectedId}`);
    }
    if (s.figureKey && !SVG_FIGURES_UNIT3[s.figureKey]?.svgContent) {
      errors.push(`Slide ${s.id} references missing figureKey: ${s.figureKey}`);
    }
    if (s.imageUrl) {
      const clean = s.imageUrl.startsWith('/') ? s.imageUrl.slice(1) : s.imageUrl;
      const full = path.resolve('public', clean);
      if (!fs.existsSync(full)) {
        errors.push(`Slide ${s.id} references missing image file: ${full}`);
      }
    }
    if (s.bullets && s.bullets.length > 5) {
      errors.push(`Slide ${s.id} ("${s.title}") has ${s.bullets.length} bullets (max 5)`);
    }
    if (s.quiz) {
      if (s.quiz.correctIndex < 0 || s.quiz.correctIndex >= s.quiz.options.length) {
        errors.push(`Slide ${s.id} quiz has invalid correctIndex ${s.quiz.correctIndex}`);
      }
    }
  });
  if (errors.length > 0) {
    throw new Error('Unit 3 slide validation failed:\n' + errors.join('\n'));
  }
  console.log(`✓ Validated ${UNIT3_SLIDES_DATA.length} Unit 3 slides (IDs 1..57, assets, bullets<=5, quizzes).`);
}

async function run() {
  validateUnit3Slides();

  const publicDir = path.resolve('public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  console.log(`Generating PowerPoint for Unit 3: ${CHAPTERS.unit3.title}...`);
  const unit3Buffer = (await exportChapterToPptx(CHAPTERS.unit3, {
    includeNotes: true,
    resolveImage: nodeImageResolver,
    svgToPng: nodeSvgRasterizer,
    mathToPng: nodeMathRasterizer,
    onProgress: (cur, tot, msg) => {
      if (cur % 10 === 0 || cur === tot) {
        console.log(`  [Unit 3] ${cur}/${tot}: ${msg}`);
      }
    }
  })) as unknown as Buffer;

  const unit3PublicPath = path.join(publicDir, 'Unit3_Strain_Gauges.pptx');
  const unit3RootPath = path.resolve('Unit3_Strain_Gauges.pptx');
  fs.writeFileSync(unit3PublicPath, unit3Buffer);
  fs.writeFileSync(unit3RootPath, unit3Buffer);
  console.log(
    `✓ Unit 3 PPTX written to:\n  - ${unit3PublicPath} (${(unit3Buffer.length / 1024).toFixed(1)} KB)\n  - ${unit3RootPath}`
  );
}

run().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
