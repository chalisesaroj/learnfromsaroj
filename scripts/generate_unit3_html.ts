/**
 * Generator script to create public/strain_gauges_presentation.html & strain_gauges_presentation.html
 * Directly synchronized with UNIT3_SLIDES_DATA and SVG_FIGURES_UNIT3.
 * Run with: npx tsx scripts/generate_unit3_html.ts
 */

import fs from 'fs';
import path from 'path';
import { UNIT3_SLIDES_DATA } from '../src/data/strainGaugeUnit3Content';
import { SVG_FIGURES_UNIT3 } from '../src/data/svgAssetsUnit3';
import { SlideData } from '../src/types/chapterDeck';

function escapeHtml(text: string): string {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatMarkdownToHtml(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

function smartMathHtml(raw: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (trimmed.includes('$') || trimmed.includes('\\(')) {
    return formatMarkdownToHtml(trimmed);
  }
  const hasLatexCmd = /\\[a-zA-Z]+|[_^]\{/.test(trimmed);
  const isSimpleMathSymbol = /^[A-Za-z](_[A-Za-z0-9]+)?$/.test(trimmed);
  if (hasLatexCmd || isSimpleMathSymbol) {
    return `$${trimmed}$`;
  }
  return formatMarkdownToHtml(trimmed);
}

function generateHtml(): string {
  const slides: SlideData[] = UNIT3_SLIDES_DATA;
  const totalSlides = slides.length;

  let slidesHtml = '';
  let overviewCardsHtml = '';

  slides.forEach((s, idx) => {
    const isDark = s.type === 'title' || s.type === 'section-divider';
    const activeClass = idx === 0 ? 'active' : '';
    const themeClass = isDark ? 'slide-dark' : 'slide-light';
    const slideNum = idx + 1;

    overviewCardsHtml += `
      <div class="overview-card" onclick="goToSlide(${idx})">
        <div class="overview-card-num" style="display:flex; justify-content:space-between; align-items:center;">
          <span>Slide ${slideNum}</span>
          ${s.youtubeVideo ? '<span style="background:rgba(220,38,38,0.2); border:1px solid rgba(239,68,68,0.5); color:#fca5a5; padding:1px 6px; border-radius:4px; font-size:10px;">▶ Video</span>' : ''}
        </div>
        <div class="overview-card-title">${escapeHtml(s.title)}</div>
        <div style="font-size:11px; color:#94a3b8; text-transform:uppercase;">${escapeHtml(s.sectionTag || 'Topic')}</div>
      </div>
    `;

    let slideInner = '';

    if (s.type === 'title') {
      slideInner = `
        <div>
          <span class="slide-tag">Pokhara University · BE Mechanical · MEC 232</span>
          <h1 class="slide-title" style="font-size: 54px; color: #ffffff; margin-top: 12px;">${escapeHtml(s.title)}</h1>
          <p class="slide-subtitle" style="font-size: 26px; color: var(--accent-amber); font-weight: 600; margin-top: 8px;">
            ${escapeHtml(s.subtitle || 'Unit III · 6 Hours')}
          </p>
        </div>

        <div class="content-grid-2">
          <div class="card-box" style="border-left: 5px solid var(--accent-teal); justify-content: center;">
            <h3 style="color: #38bdf8; font-size: 22px; margin-bottom: 14px; font-weight: 700;">Unit III Overview</h3>
            <ul class="clean-list" style="font-size: 20px; gap: 12px;">
              ${(s.bullets || []).map((b) => `<li>${formatMarkdownToHtml(b)}</li>`).join('')}
            </ul>
          </div>
          <div class="card-box" style="border-left: 5px solid var(--accent-amber); align-items: center; justify-content: center;">
            ${
              s.imageUrl
                ? `<img src="${escapeHtml(s.imageUrl.startsWith('/') ? s.imageUrl.slice(1) : s.imageUrl)}" alt="${escapeHtml(s.imageCaption || s.title)}" style="max-height: 310px; max-width: 100%; border-radius: 8px; object-fit: cover;" />
                   <p style="font-size: 14px; color: #cbd5e1; margin-top: 10px; text-align: center;">${escapeHtml(s.imageCaption || '')}</p>`
                : `<p style="font-size: 22px; color: #f8fafc; text-align: center;">${escapeHtml(s.takeaway || '')}</p>`
            }
          </div>
        </div>

        <div class="slide-footer">
          <span>Unit III · Strain Gauges (3.1 – 3.4)</span>
          <span>Er. Saroj Chalise · IOE Pulchowk</span>
          <span>Slide ${slideNum} of ${totalSlides}</span>
        </div>
      `;
    } else if (s.type === 'section-divider') {
      slideInner = `
        <div>
          <span class="slide-tag">${escapeHtml(s.sectionTag || 'SECTION')}</span>
          <h1 class="slide-title" style="font-size: 48px; margin-top: 16px; color: #ffffff;">${escapeHtml(s.title)}</h1>
          <p class="slide-subtitle" style="color: var(--accent-amber); font-size: 24px; margin-top: 8px;">
            ${escapeHtml(s.subtitle || '')}
          </p>
        </div>

        <div class="card-box" style="border-left: 5px solid var(--accent-teal); max-width: 1020px; margin: 24px auto; padding: 26px 30px;">
          <h4 style="color: #38bdf8; font-size: 17px; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.06em;">Core Takeaway</h4>
          <p style="font-size: 23px; color: #e2e8f0; line-height: 1.55;">
            ${formatMarkdownToHtml(s.takeaway || '')}
          </p>
        </div>

        <div class="slide-footer">
          <span>${escapeHtml(s.sectionTag || 'Unit III')}</span>
          <span>Er. Saroj Chalise</span>
          <span>Slide ${slideNum} of ${totalSlides}</span>
        </div>
      `;
    } else if (s.type === 'review' && s.bullets && s.bullets.length > 0) {
      const cardsHtml = s.bullets
        .map((formula, i) => {
          let name = `Item ${i + 1}`;
          let math = formula;
          const colonBoldIdx = formula.indexOf(':** ');
          const colonSpaceIdx = formula.indexOf(': ');
          if (colonBoldIdx >= 0) {
            name = formula.slice(0, colonBoldIdx + 3).trim();
            math = formula.slice(colonBoldIdx + 4).trim();
          } else if (colonSpaceIdx >= 0) {
            name = formula.slice(0, colonSpaceIdx).trim();
            math = formula.slice(colonSpaceIdx + 2).trim();
          } else if (formula.includes(':')) {
            const cIdx = formula.indexOf(':');
            name = formula.slice(0, cIdx).trim();
            math = formula.slice(cIdx + 1).trim();
          }
          const formattedMath = math.includes('$') ? formatMarkdownToHtml(math) : `$$${math}$$`;
          return `
            <div style="background:#ffffff; border:1px solid #cbd5e1; border-left: 4px solid var(--accent-teal); border-radius:10px; padding:12px 16px; display:flex; flex-direction:column; justify-content:space-between; gap:6px;">
              <div style="font-size:15px; font-weight:700; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:4px;">
                ${formatMarkdownToHtml(name)}
              </div>
              <div style="font-size:20px; color:#0f766e; text-align:center; padding: 2px 0;">
                ${formattedMath}
              </div>
            </div>
          `;
        })
        .join('');

      slideInner = `
        <div>
          <span class="slide-tag">${escapeHtml(s.sectionTag || 'Summary')}</span>
          <h2 class="slide-title">${escapeHtml(s.title)}</h2>
          ${s.subtitle ? `<p class="slide-subtitle">${escapeHtml(s.subtitle)}</p>` : ''}
        </div>

        <div style="flex:1; display:grid; grid-template-columns: repeat(2, 1fr); gap: 12px; align-content: center;">
          ${cardsHtml}
        </div>

        <div class="slide-footer">
          <span>${formatMarkdownToHtml(s.takeaway || '')}</span>
          <span>Er. Saroj Chalise · MEC 232</span>
          <span>Slide ${slideNum} of ${totalSlides}</span>
        </div>
      `;
    } else {
      let leftContent = '';

      if (s.figureKey && SVG_FIGURES_UNIT3[s.figureKey]?.svgContent) {
        const rawSvg = SVG_FIGURES_UNIT3[s.figureKey].svgContent;
        leftContent += `
          <div class="card-box" style="padding: 10px; align-items: center;">
            <div style="width: 100%; max-height: 440px; display: flex; justify-content: center;">
              ${rawSvg.replace('<svg ', '<svg style="max-height: 430px; width: 100%; height: auto;" ')}
            </div>
          </div>
        `;
      } else if (s.imageUrl) {
        const imgSrc = s.imageUrl.startsWith('/') ? s.imageUrl.slice(1) : s.imageUrl;
        leftContent += `
          <div class="card-box" style="padding: 12px; align-items: center;">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(s.imageCaption || s.title)}" style="max-height: 250px; max-width: 100%; border-radius: 8px; object-fit: contain;" />
            ${s.imageCaption ? `<p style="font-size: 13px; color: #475569; margin-top: 6px; text-align:center;">${escapeHtml(s.imageCaption)}</p>` : ''}
          </div>
        `;
      }

      const eqLatex = s.formulaBlock?.equation || s.equation;
      const eqLabel = s.formulaBlock?.label;
      const eqDesc = s.formulaBlock?.description || s.equationDescription;
      if (eqLatex) {
        leftContent += `
          <div class="math-banner">
            ${eqLabel ? `<div style="font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--accent-teal); margin-bottom: 6px;">${escapeHtml(eqLabel)}</div>` : ''}
            <div style="font-size: 27px; color: #0f172a;">$$${eqLatex}$$</div>
            ${eqDesc ? `<p style="font-size: 16px; color: #475569; font-style: italic; margin-top: 6px;">${escapeHtml(eqDesc)}</p>` : ''}
          </div>
        `;
      }

      const syms = s.formulaBlock?.symbols || s.symbols;
      if (syms && syms.length > 0) {
        leftContent += `
          <div class="card-box" style="padding: 12px 16px;">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; font-size: 16px;">
              ${syms.map((sym) => `
                <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; line-height: 1.4;">
                  <strong style="color: var(--accent-teal); font-size: 19px;">$${sym.symbol}$</strong> —
                  <strong style="color: #0f172a;">${escapeHtml(sym.name)}</strong>
                  ${sym.unit ? `<span style="color:#475569; font-size: 14px;">[${escapeHtml(sym.unit)}]</span>` : ''}:
                  <span style="color:#334155; font-size: 15px;">${escapeHtml(sym.description || '')}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (s.definition) {
        leftContent += `
          <div class="card-box" style="border-left: 5px solid var(--accent-teal); gap: 10px;">
            <div style="display:flex; align-items:baseline; gap:12px; flex-wrap:wrap;">
              <h3 style="color: var(--accent-teal); font-size: 26px; font-weight: 800;">${escapeHtml(s.definition.term)}</h3>
              ${s.definition.symbol ? `<span style="font-size:17px; background:#e0f2fe; color:#0369a1; padding:2px 10px; border-radius:6px; font-weight:700;">Symbol: ${formatMarkdownToHtml(s.definition.symbol)}</span>` : ''}
              ${s.definition.units ? `<span style="font-size:16px; color:#475569; font-weight:600;">Units: [${escapeHtml(s.definition.units)}]</span>` : ''}
            </div>
            <blockquote style="font-size: 22px; font-style: italic; color: #0f172a; border-left: 4px solid #cbd5e1; padding-left: 14px; margin: 4px 0; line-height: 1.45;">
              "${escapeHtml(s.definition.formalDefinition || s.definition.formalText || '')}"
            </blockquote>
            ${s.definition.operationalMeaning ? `<p style="font-size: 17px; color: #334155; line-height: 1.45;">${formatMarkdownToHtml(s.definition.operationalMeaning)}</p>` : ''}
          </div>
        `;
      }

      if (s.analogy) {
        leftContent += `
          <div class="card-box" style="border-left: 5px solid var(--accent-amber);">
            <h3 style="color: #b45309; font-size: 21px; margin-bottom: 10px;">Mental Model: ${escapeHtml(s.analogy.everydayConcept)}</h3>
            <div class="content-grid-2" style="margin: 4px 0;">
              <div style="background:#f8fafc; padding:14px; border-radius:8px; border:1px solid #e2e8f0; font-size:17px; line-height:1.45;">
                <strong style="color:#0f172a; display:block; margin-bottom:4px;">Engineering Mapping:</strong>
                ${escapeHtml(s.analogy.technicalMapping)}
              </div>
              <div style="background:#f0fdf4; padding:14px; border-radius:8px; border:1px solid #bbf7d0; font-size:17px; line-height:1.45;">
                <strong style="color:#15803d; display:block; margin-bottom:4px;">Why It Works:</strong>
                ${escapeHtml(s.analogy.whyItWorks)}
              </div>
            </div>
            <p style="font-size: 15px; color: #b91c1c; margin-top: 8px;"><strong>Watch Out:</strong> ${escapeHtml(s.analogy.limitsOfAnalogy)}</p>
          </div>
        `;
      }

      if (s.comparisonTable) {
        leftContent += `
          <div class="card-box" style="padding: 16px;">
            <table style="width:100%; border-collapse: collapse; font-size: 17px;">
              <thead>
                <tr style="background:#0f172a; color:#ffffff;">
                  ${s.comparisonTable.headers.map((h) => `<th style="text-align:left; padding:11px 14px; font-size: 18px;">${formatMarkdownToHtml(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${s.comparisonTable.rows.map((r, ri) => `
                  <tr style="border-bottom: 1px solid #e2e8f0; background: ${ri % 2 === 0 ? '#ffffff' : '#f8fafc'};">
                    ${r.map((cell, ci) => `<td style="padding:10px 14px; line-height: 1.4; ${ci === 0 ? 'font-weight:700; color:#0f172a;' : 'color:#1e293b;'}">${formatMarkdownToHtml(cell)}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
            ${s.comparisonTable.verdict ? `<p style="font-size: 16px; color: var(--accent-teal); font-weight: 700; margin-top: 12px;">Selection Rule: ${formatMarkdownToHtml(s.comparisonTable.verdict)}</p>` : ''}
          </div>
        `;
      }

      if (s.workedExample) {
        const we = s.workedExample;
        const givenChips = we.given
          ? Object.entries(we.given)
              .map(
                ([k, v]) =>
                  `<span style="background:#f1f5f9; border:1px solid #cbd5e1; border-radius:6px; padding:4px 10px; font-size:15px; color:#1e293b;"><strong>${smartMathHtml(k)}</strong> = ${smartMathHtml(String(v))}</span>`
              )
              .join('')
          : '';
        leftContent += `
          <div class="card-box" style="border-left: 5px solid #059669; gap: 12px;">
            <p style="font-size: 19px; font-weight: 700; color: #0f172a; line-height: 1.4;">${formatMarkdownToHtml(we.problem)}</p>
            ${givenChips ? `<div style="display:flex; flex-wrap:wrap; gap:8px;">${givenChips}</div>` : ''}
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 12px;">
              ${we.steps.map((st) => `
                <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px 14px;">
                  <div style="font-size:16px; font-weight:700; color:#047857; margin-bottom:6px;">Step ${st.stepNumber}: ${escapeHtml(st.title)}</div>
                  ${st.math ? `<div style="font-size:19px; margin: 6px 0; color:#0f172a;">$$${st.math}$$</div>` : ''}
                  <p style="font-size:15px; color:#334155; line-height:1.4;">${formatMarkdownToHtml(st.explanation)}</p>
                </div>
              `).join('')}
            </div>
            <div style="background:#ecfdf5; border:1.5px solid #16a34a; border-radius:8px; padding:10px 16px; font-size:20px; color:#065f46; font-weight:700; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
              <span>Final Answer:</span>
              <span>${smartMathHtml(we.finalAnswer)}</span>
            </div>
            ${we.practicalInsight ? `<p style="font-size:15px; color:#334155; font-style:italic;">${formatMarkdownToHtml(we.practicalInsight)}</p>` : ''}
          </div>
        `;
      }

      if (s.quiz) {
        const q = s.quiz;
        leftContent += `
          <div class="card-box" style="border-left: 5px solid #7c3aed; gap: 14px;">
            <h3 style="font-size: 23px; color: #0f172a; line-height: 1.4;">${formatMarkdownToHtml(q.question)}</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              ${q.options.map((opt, oIdx) => `
                <button class="quiz-btn" onclick="checkQuiz(${slideNum}, ${oIdx}, ${q.correctIndex}, this)">
                  <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${formatMarkdownToHtml(opt)}
                </button>
              `).join('')}
            </div>
            <div id="quiz-fb-${slideNum}" style="display:none; padding:12px 16px; border-radius:8px; font-size:17px; line-height:1.45;">
              ${formatMarkdownToHtml(q.explanation)}
            </div>
          </div>
        `;
      }

      if (s.bullets && s.bullets.length > 0) {
        leftContent += `
          <div class="card-box">
            <ul class="clean-list">
              ${s.bullets.map((b) => `<li>${formatMarkdownToHtml(b)}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      let bodyHtml = leftContent;

      if (s.youtubeVideo) {
        const ytId = encodeURIComponent(s.youtubeVideo.videoId);
        const startParam = s.youtubeVideo.startSeconds ? `&start=${s.youtubeVideo.startSeconds}` : '';
        const ytEmbedSrc = `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1${startParam}`;
        const ytWatchHref = `https://www.youtube.com/watch?v=${ytId}${s.youtubeVideo.startSeconds ? `&t=${s.youtubeVideo.startSeconds}s` : ''}`;
        const videoCard = `
          <div class="card-box" style="padding: 14px 16px; border-left: 5px solid #dc2626; justify-content: center;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap;">
              <div>
                <span style="font-size:11px; font-weight:800; color:#dc2626; text-transform:uppercase; letter-spacing:0.06em;">▶ Video Demonstration${s.youtubeVideo.channel ? ` · ${escapeHtml(s.youtubeVideo.channel)}` : ''}</span>
                <div style="font-size:16px; font-weight:700; color:#0f172a; margin-top:2px;">${escapeHtml(s.youtubeVideo.title)}</div>
              </div>
              <a href="${ytWatchHref}" target="_blank" rel="noopener noreferrer" style="font-size:12px; font-weight:700; color:#b91c1c; background:#fef2f2; border:1px solid #fecaca; padding:5px 10px; border-radius:6px; text-decoration:none;">YouTube ↗</a>
            </div>
            <div style="position:relative; width:100%; aspect-ratio:16/9; border-radius:8px; overflow:hidden; background:#020617; border:1px solid #cbd5e1;">
              <iframe src="${ytEmbedSrc}" title="${escapeHtml(s.youtubeVideo.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute; inset:0; width:100%; height:100%; border:0;"></iframe>
            </div>
            ${s.youtubeVideo.topicNote ? `<p style="font-size:14px; color:#475569; margin-top:8px; line-height:1.4;">${escapeHtml(s.youtubeVideo.topicNote)}</p>` : ''}
          </div>
        `;
        if (leftContent.trim()) {
          bodyHtml = `
            <div style="display:grid; grid-template-columns: 1.15fr 0.85fr; gap: 18px; align-items: center;">
              <div style="display:flex; flex-direction:column; gap:12px;">${leftContent}</div>
              <div>${videoCard}</div>
            </div>
          `;
        } else {
          bodyHtml = videoCard;
        }
      }

      slideInner = `
        <div>
          <span class="slide-tag">${escapeHtml(s.sectionTag || 'Unit III')}</span>
          <h2 class="slide-title">${escapeHtml(s.title)}</h2>
          ${s.subtitle ? `<p class="slide-subtitle">${formatMarkdownToHtml(s.subtitle)}</p>` : ''}
        </div>

        <div style="flex:1; display:flex; flex-direction:column; justify-content:center; gap: 12px;">
          ${bodyHtml}
        </div>

        <div class="slide-footer">
          <span>${formatMarkdownToHtml(s.takeaway || '')}</span>
          <span>Er. Saroj Chalise · MEC 232</span>
          <span>Slide ${slideNum} of ${totalSlides}</span>
        </div>
      `;
    }

    slidesHtml += `
      <section class="slide ${themeClass} ${activeClass}" data-notes="${escapeHtml(s.speakerNotes || '')}">
        ${slideInner}
      </section>
    `;
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Unit III: Strain Gauges · Classroom Presentation · Er. Saroj Chalise</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js"
    onload="updateSlide();"></script>
  <style>
    :root {
      --bg-dark: #101B2A;
      --bg-light: #EDF1F5;
      --accent-teal: #147D8B;
      --accent-amber: #E7A83E;
      --text-dark: #172B45;
      --text-muted: #475569;
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: var(--font-sans); background: #0b111a; color: #f8fafc; overflow: hidden; height: 100vh; display: flex; flex-direction: column; }
    header, footer { background: rgba(16,27,42,0.95); padding: 10px 24px; display: flex; justify-content: space-between; align-items: center; height: 52px; z-index: 50; }
    header { border-bottom: 1px solid rgba(255,255,255,0.1); }
    footer { border-top: 1px solid rgba(255,255,255,0.1); }
    .btn-ctrl { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: #e2e8f0; padding: 5px 12px; font-size: 12px; font-weight: 600; border-radius: 6px; cursor: pointer; }
    .btn-ctrl:hover { background: rgba(20,125,139,0.4); }
    #stage-container { flex: 1; display: flex; justify-content: center; align-items: center; padding: 16px; background: radial-gradient(circle at center, #132235 0%, #090e17 100%); }
    #stage { width: 100%; max-width: 1540px; aspect-ratio: 16/9; border-radius: 12px; position: relative; overflow: hidden; box-shadow: 0 25px 60px -15px rgba(0,0,0,0.7); }
    .slide { position: absolute; inset: 0; padding: 34px 48px; display: none; flex-direction: column; justify-content: space-between; overflow-y: auto; }
    .slide.active { display: flex; }
    .slide-dark { background: linear-gradient(135deg, #0f172a 0%, #172554 100%); color: #f8fafc; }
    .slide-light { background: var(--bg-light); color: var(--text-dark); }
    .slide-tag { display: inline-block; font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; padding: 4px 12px; border-radius: 999px; background: rgba(20,125,139,0.14); color: var(--accent-teal); margin-bottom: 8px; }
    .slide-dark .slide-tag { background: rgba(231,168,62,0.18); color: var(--accent-amber); }
    .slide-title { font-size: 38px; font-weight: 800; line-height: 1.14; }
    .slide-subtitle { font-size: 20px; color: var(--text-muted); margin-top: 5px; font-weight: 500; }
    .slide-dark .slide-subtitle { color: #cbd5e1; }
    .card-box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 18px 24px; display: flex; flex-direction: column; box-shadow: 0 4px 12px rgba(0,0,0,0.04); }
    .slide-dark .card-box { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.14); }
    .content-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .clean-list { list-style: none; display: flex; flex-direction: column; gap: 14px; font-size: 22px; line-height: 1.48; }
    .clean-list li { position: relative; padding-left: 26px; }
    .clean-list li::before { content: "•"; color: var(--accent-teal); font-size: 26px; position: absolute; left: 4px; top: -3px; font-weight: bold; }
    .slide-dark .clean-list li::before { color: var(--accent-amber); }
    .math-banner { background: #ffffff; border: 1.5px solid #cbd5e1; border-left: 5px solid var(--accent-teal); border-radius: 10px; padding: 14px 22px; text-align: center; font-size: 25px; }
    .quiz-btn { text-align: left; padding: 14px 18px; border-radius: 8px; border: 1.5px solid #cbd5e1; background: #f8fafc; font-size: 19px; line-height: 1.35; cursor: pointer; color: #0f172a; }
    .quiz-btn:hover { background: #e2e8f0; }
    .slide-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid rgba(0,0,0,0.08); font-size: 14px; color: var(--text-muted); font-weight: 600; gap: 12px; }
    .slide-dark .slide-footer { border-top-color: rgba(255,255,255,0.12); color: #94a3b8; }
    .nav-btn { background: var(--accent-teal); color: #fff; border: none; padding: 8px 18px; border-radius: 6px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }
    .progress-bar-container { flex: 1; max-width: 450px; height: 6px; background: rgba(255,255,255,0.15); border-radius: 3px; overflow: hidden; margin: 0 20px; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent-teal), var(--accent-amber)); width: 0%; transition: width 0.25s ease; }
    #notes-drawer { position: fixed; bottom: 52px; left: 0; right: 0; background: rgba(15,23,42,0.97); border-top: 2px solid var(--accent-amber); color: #e2e8f0; padding: 16px 32px; font-size: 16px; line-height: 1.6; max-height: 200px; overflow-y: auto; transform: translateY(100%); transition: transform 0.25s ease; z-index: 40; }
    #notes-drawer.open { transform: translateY(0); }
    #overview-modal { position: fixed; inset: 0; background: rgba(9,14,23,0.94); z-index: 60; padding: 32px; display: none; overflow-y: auto; }
    #overview-modal.open { display: block; }
    .overview-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; max-width: 1400px; margin: 0 auto; }
    .overview-card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 12px; cursor: pointer; }
    .overview-card:hover { border-color: var(--accent-amber); }
    .overview-card-num { font-size: 12px; color: var(--accent-amber); font-weight: 700; }
    .overview-card-title { font-size: 15px; font-weight: 700; color: #fff; margin: 4px 0; }
  </style>
</head>
<body>
  <header>
    <div style="font-size:14px; font-weight:700; color:var(--accent-amber);">
      MEC 232 · Unit III: Strain Gauges (6 Hours)
    </div>
    <div style="display:flex; gap:10px;">
      <button class="btn-ctrl" onclick="toggleNotes()">Classroom Script [S]</button>
      <button class="btn-ctrl" onclick="toggleOverview()">Grid [O]</button>
      <button class="btn-ctrl" onclick="toggleFullscreen()">Fullscreen [F]</button>
    </div>
  </header>
  <div id="stage-container"><div id="stage">${slidesHtml}</div></div>
  <footer>
    <div style="display:flex; gap:10px;">
      <button id="btn-prev" class="nav-btn" onclick="prevSlide()">← Prev</button>
      <button id="btn-next" class="nav-btn" onclick="nextSlide()">Next →</button>
    </div>
    <div class="progress-bar-container"><div id="progress-fill" class="progress-fill"></div></div>
    <div style="font-size:13px; font-weight:700; font-family:var(--font-mono); color:#94a3b8;">
      <span id="slide-num">1</span> / ${totalSlides}
    </div>
  </footer>
  <div id="notes-drawer">
    <div style="font-weight:700; color:var(--accent-amber); font-size:12px; text-transform:uppercase; margin-bottom:4px;">Teacher Notes:</div>
    <div id="notes-content"></div>
  </div>
  <div id="overview-modal" onclick="if(event.target === this) toggleOverview()">
    <div style="max-width:1400px; margin:0 auto 20px auto; display:flex; justify-content:space-between; align-items:center;">
      <h2 style="font-size:22px; font-weight:800;">Unit III Overview · ${totalSlides} Slides</h2>
      <button class="btn-ctrl" onclick="toggleOverview()">Close [Esc]</button>
    </div>
    <div class="overview-grid">${overviewCardsHtml}</div>
  </div>
  <script>
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    function updateSlide() {
      slides.forEach((s, idx) => s.classList.toggle('active', idx === currentSlide));
      document.getElementById('slide-num').textContent = currentSlide + 1;
      document.getElementById('progress-fill').style.width = ((currentSlide + 1) / totalSlides * 100) + '%';
      document.getElementById('notes-content').textContent = slides[currentSlide].getAttribute('data-notes') || '';
      document.getElementById('btn-prev').disabled = currentSlide === 0;
      document.getElementById('btn-next').disabled = currentSlide === totalSlides - 1;
      if (window.renderMathInElement) {
        renderMathInElement(slides[currentSlide], {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\\\(', right: '\\\\)', display: false }
          ],
          throwOnError: false
        });
      }
    }
    function nextSlide() { if (currentSlide < totalSlides - 1) { currentSlide++; updateSlide(); } }
    function prevSlide() { if (currentSlide > 0) { currentSlide--; updateSlide(); } }
    function goToSlide(i) { currentSlide = i; updateSlide(); document.getElementById('overview-modal').classList.remove('open'); }
    function toggleNotes() { document.getElementById('notes-drawer').classList.toggle('open'); }
    function toggleOverview() { document.getElementById('overview-modal').classList.toggle('open'); }
    function toggleFullscreen() { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(()=>{}); else document.exitFullscreen().catch(()=>{}); }
    function checkQuiz(slideNum, picked, correct, btn) {
      const fb = document.getElementById('quiz-fb-' + slideNum);
      fb.style.display = 'block';
      if (picked === correct) {
        btn.style.background = '#d1fae5'; btn.style.borderColor = '#059669';
        fb.style.background = '#ecfdf5'; fb.style.color = '#065f46';
        fb.innerHTML = '<strong>Correct!</strong> ' + fb.textContent;
      } else {
        btn.style.background = '#fee2e2'; btn.style.borderColor = '#dc2626';
        fb.style.background = '#fef2f2'; fb.style.color = '#991b1b';
        fb.innerHTML = '<strong>Not quite — review hint:</strong> ' + fb.textContent;
      }
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); nextSlide(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); }
      else if (e.key === 's' || e.key === 'S') toggleNotes();
      else if (e.key === 'o' || e.key === 'O') toggleOverview();
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      else if (e.key === 'Escape') document.getElementById('overview-modal').classList.remove('open');
    });
    window.addEventListener('DOMContentLoaded', updateSlide);
  </script>
</body>
</html>`;
}

const html = generateHtml();
fs.writeFileSync(path.resolve('public', 'strain_gauges_presentation.html'), html, 'utf-8');
fs.writeFileSync(path.resolve('strain_gauges_presentation.html'), html, 'utf-8');
console.log('Generated Unit 3 HTML presentation:', (html.length / 1024).toFixed(1), 'KB');
