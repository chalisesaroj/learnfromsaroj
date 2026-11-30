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
          ${s.youtubeVideo ? '<span style="background:rgba(220,38,38,0.2); border:1px solid rgba(239,68,68,0.5); color:#fca5a5; padding:1px 6px; border-radius:4px; font-size:9px;">▶ Video</span>' : ''}
        </div>
        <div class="overview-card-title">${escapeHtml(s.title)}</div>
        <div style="font-size:10px; color:#64748b; text-transform:uppercase;">${escapeHtml(s.sectionTag || 'Topic')}</div>
      </div>
    `;

    let slideInner = '';

    if (s.type === 'title') {
      slideInner = `
        <div>
          <span class="slide-tag">Pokhara University · BE Mechanical · MEC 232</span>
          <h1 class="slide-title" style="font-size: 48px; color: #ffffff; margin-top: 10px;">${escapeHtml(s.title)}</h1>
          <p class="slide-subtitle" style="font-size: 22px; color: var(--accent-amber); font-weight: 600;">
            ${escapeHtml(s.subtitle || 'Unit III · 6 Hours')}
          </p>
        </div>

        <div class="content-grid-2">
          <div class="card-box" style="border-left: 4px solid var(--accent-teal);">
            <h3 style="color: #38bdf8; font-size: 18px; margin-bottom: 12px; font-weight: 700;">Unit III Overview</h3>
            <ul class="clean-list" style="font-size: 15px; gap: 10px;">
              ${(s.bullets || []).map((b) => `<li>${formatMarkdownToHtml(b)}</li>`).join('')}
            </ul>
          </div>
          <div class="card-box" style="border-left: 4px solid var(--accent-amber); align-items: center; justify-content: center;">
            ${
              s.imageUrl
                ? `<img src="${escapeHtml(s.imageUrl.startsWith('/') ? s.imageUrl.slice(1) : s.imageUrl)}" alt="${escapeHtml(s.imageCaption || s.title)}" style="max-height: 290px; max-width: 100%; border-radius: 8px; object-fit: cover;" />
                   <p style="font-size: 12px; color: #cbd5e1; margin-top: 8px; text-align: center;">${escapeHtml(s.imageCaption || '')}</p>`
                : `<p style="font-size: 18px; color: #f8fafc; text-align: center;">${escapeHtml(s.takeaway || '')}</p>`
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
          <h1 class="slide-title" style="font-size: 42px; margin-top: 15px; color: #ffffff;">${escapeHtml(s.title)}</h1>
          <p class="slide-subtitle" style="color: var(--accent-amber); font-size: 20px;">
            ${escapeHtml(s.subtitle || '')}
          </p>
        </div>

        <div class="card-box" style="border-left: 4px solid var(--accent-teal); max-width: 960px; margin: 24px auto;">
          <h4 style="color: #38bdf8; font-size: 15px; margin-bottom: 8px; text-transform: uppercase;">Core Takeaway</h4>
          <p style="font-size: 19px; color: #e2e8f0; line-height: 1.6;">
            ${escapeHtml(s.takeaway || '')}
          </p>
        </div>

        <div class="slide-footer">
          <span>${escapeHtml(s.sectionTag || 'Unit III')}</span>
          <span>Er. Saroj Chalise</span>
          <span>Slide ${slideNum} of ${totalSlides}</span>
        </div>
      `;
    } else {
      let contentSection = '';

      if (s.figureKey && SVG_FIGURES_UNIT3[s.figureKey]?.svgContent) {
        const rawSvg = SVG_FIGURES_UNIT3[s.figureKey].svgContent;
        contentSection += `
          <div class="card-box" style="padding: 10px; margin-bottom: 12px; align-items: center;">
            <div style="width: 100%; max-height: 410px; display: flex; justify-content: center;">
              ${rawSvg.replace('<svg ', '<svg style="max-height: 400px; width: 100%; height: auto;" ')}
            </div>
          </div>
        `;
      } else if (s.imageUrl) {
        const imgSrc = s.imageUrl.startsWith('/') ? s.imageUrl.slice(1) : s.imageUrl;
        contentSection += `
          <div class="card-box" style="padding: 10px; margin-bottom: 12px; align-items: center;">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(s.imageCaption || s.title)}" style="max-height: 240px; max-width: 100%; border-radius: 8px; object-fit: contain;" />
            ${s.imageCaption ? `<p style="font-size: 12px; color: #64748b; margin-top: 6px; text-align:center;">${escapeHtml(s.imageCaption)}</p>` : ''}
          </div>
        `;
      }

      const eqLatex = s.formulaBlock?.equation || s.equation;
      if (eqLatex) {
        contentSection += `
          <div class="math-banner">
            $$${eqLatex}$$
          </div>
        `;
      }

      const syms = s.formulaBlock?.symbols || s.symbols;
      if (syms && syms.length > 0) {
        contentSection += `
          <div class="card-box" style="padding: 12px 16px; margin-bottom: 12px;">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; font-size: 13px;">
              ${syms.map((sym) => `
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 10px;">
                  <strong style="color: var(--accent-teal);">$${sym.symbol}$</strong> — <strong>${escapeHtml(sym.name)}</strong>
                  ${sym.unit ? `<span style="color:#64748b;">[${escapeHtml(sym.unit)}]</span>` : ''}:
                  <span style="color:#475569;">${escapeHtml(sym.description || '')}</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (s.definition) {
        contentSection += `
          <div class="card-box" style="border-left: 4px solid var(--accent-teal); margin-bottom: 12px;">
            <h3 style="color: var(--accent-teal); font-size: 20px; margin-bottom: 8px;">${escapeHtml(s.definition.term)}</h3>
            <blockquote style="font-size: 16px; font-style: italic; color: #1e293b; border-left: 3px solid #cbd5e1; padding-left: 12px; margin: 8px 0;">
              "${escapeHtml(s.definition.formalDefinition || s.definition.formalText || '')}"
            </blockquote>
            ${s.definition.operationalMeaning ? `<p style="font-size: 14px; color: #334155; margin-top: 6px;">${escapeHtml(s.definition.operationalMeaning)}</p>` : ''}
          </div>
        `;
      }

      if (s.analogy) {
        contentSection += `
          <div class="card-box" style="border-left: 4px solid var(--accent-amber); margin-bottom: 12px;">
            <h3 style="color: #b45309; font-size: 17px; margin-bottom: 10px;">Mental Model: ${escapeHtml(s.analogy.everydayConcept)}</h3>
            <div class="content-grid-2" style="margin: 4px 0;">
              <div style="background:#f8fafc; padding:12px; border-radius:8px; border:1px solid #e2e8f0; font-size:14px;">
                <strong style="color:#0f172a; display:block; margin-bottom:4px;">Engineering Mapping:</strong>
                ${escapeHtml(s.analogy.technicalMapping)}
              </div>
              <div style="background:#f0fdf4; padding:12px; border-radius:8px; border:1px solid #bbf7d0; font-size:14px;">
                <strong style="color:#15803d; display:block; margin-bottom:4px;">Why It Works:</strong>
                ${escapeHtml(s.analogy.whyItWorks)}
              </div>
            </div>
            <p style="font-size: 13px; color: #b91c1c; margin-top: 8px;"><strong>Watch Out:</strong> ${escapeHtml(s.analogy.limitsOfAnalogy)}</p>
          </div>
        `;
      }

      if (s.comparisonTable) {
        contentSection += `
          <div class="card-box" style="padding: 14px; margin-bottom: 12px;">
            <table style="width:100%; border-collapse: collapse; font-size: 14px;">
              <thead>
                <tr style="background:#f1f5f9; border-bottom: 2px solid #cbd5e1;">
                  ${s.comparisonTable.headers.map((h) => `<th style="text-align:left; padding:10px 12px; color:#0f172a;">${escapeHtml(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${s.comparisonTable.rows.map((r) => `
                  <tr style="border-bottom: 1px solid #e2e8f0;">
                    ${r.map((cell, ci) => `<td style="padding:9px 12px; ${ci === 0 ? 'font-weight:700; color:#0f172a;' : 'color:#334155;'}">${formatMarkdownToHtml(cell)}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
            ${s.comparisonTable.verdict ? `<p style="font-size: 13px; color: var(--accent-teal); font-weight: 600; margin-top: 10px;">${escapeHtml(s.comparisonTable.verdict)}</p>` : ''}
          </div>
        `;
      }

      if (s.workedExample) {
        const we = s.workedExample;
        contentSection += `
          <div class="card-box" style="border-left: 4px solid #059669; margin-bottom: 12px; gap: 10px;">
            <p style="font-size: 15px; font-weight: 700; color: #0f172a;">${escapeHtml(we.problem)}</p>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px;">
              ${we.steps.map((st) => `
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:10px 12px;">
                  <div style="font-size:13px; font-weight:700; color:#047857; margin-bottom:4px;">Step ${st.stepNumber}: ${escapeHtml(st.title)}</div>
                  ${st.math ? `<div style="font-size:14px; margin: 4px 0;">$$${st.math}$$</div>` : ''}
                  <p style="font-size:12px; color:#475569;">${escapeHtml(st.explanation)}</p>
                </div>
              `).join('')}
            </div>
            <div style="background:#ecfdf5; border:1px solid #86efac; border-radius:8px; padding:8px 12px; font-size:14px; color:#065f46; font-weight:700;">
              Final Answer: $$${we.finalAnswer}$$
            </div>
            ${we.practicalInsight ? `<p style="font-size:13px; color:#475569; font-style:italic;">${escapeHtml(we.practicalInsight)}</p>` : ''}
          </div>
        `;
      }

      if (s.quiz) {
        const q = s.quiz;
        contentSection += `
          <div class="card-box" style="border-left: 4px solid #7c3aed; margin-bottom: 12px; gap: 12px;">
            <h3 style="font-size: 18px; color: #0f172a;">${escapeHtml(q.question)}</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              ${q.options.map((opt, oIdx) => `
                <button class="quiz-btn" onclick="checkQuiz(${slideNum}, ${oIdx}, ${q.correctIndex}, this)">
                  <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${escapeHtml(opt)}
                </button>
              `).join('')}
            </div>
            <div id="quiz-fb-${slideNum}" style="display:none; padding:10px 14px; border-radius:8px; font-size:14px;">
              ${escapeHtml(q.explanation)}
            </div>
          </div>
        `;
      }

      if (s.bullets && s.bullets.length > 0) {
        contentSection += `
          <div class="card-box">
            <ul class="clean-list">
              ${s.bullets.map((b) => `<li>${formatMarkdownToHtml(b)}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      if (s.youtubeVideo) {
        const ytId = encodeURIComponent(s.youtubeVideo.videoId);
        const startParam = s.youtubeVideo.startSeconds ? `&start=${s.youtubeVideo.startSeconds}` : '';
        const ytEmbedSrc = `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1${startParam}`;
        const ytWatchHref = `https://www.youtube.com/watch?v=${ytId}${s.youtubeVideo.startSeconds ? `&t=${s.youtubeVideo.startSeconds}s` : ''}`;
        contentSection += `
          <div class="card-box" style="margin-top: 6px; padding: 12px 16px; border-left: 4px solid #dc2626;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px; flex-wrap:wrap;">
              <div>
                <span style="font-size:10px; font-weight:800; color:#dc2626; text-transform:uppercase; letter-spacing:0.06em;">▶ Embedded Video Lesson${s.youtubeVideo.channel ? ` · ${escapeHtml(s.youtubeVideo.channel)}` : ''}</span>
                <div style="font-size:14px; font-weight:700; color:#0f172a; margin-top:2px;">${escapeHtml(s.youtubeVideo.title)}</div>
              </div>
              <a href="${ytWatchHref}" target="_blank" rel="noopener noreferrer" style="font-size:11px; font-weight:700; color:#b91c1c; background:#fef2f2; border:1px solid #fecaca; padding:4px 10px; border-radius:6px; text-decoration:none;">Open on YouTube ↗</a>
            </div>
            <div style="position:relative; width:100%; max-width:560px; margin:0 auto; aspect-ratio:16/9; border-radius:8px; overflow:hidden; background:#020617; border:1px solid #cbd5e1;">
              <iframe src="${ytEmbedSrc}" title="${escapeHtml(s.youtubeVideo.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute; inset:0; width:100%; height:100%; border:0;"></iframe>
            </div>
            ${s.youtubeVideo.topicNote ? `<p style="font-size:12px; color:#475569; margin-top:8px;">${escapeHtml(s.youtubeVideo.topicNote)}</p>` : ''}
          </div>
        `;
      }

      slideInner = `
        <div>
          <span class="slide-tag">${escapeHtml(s.sectionTag || 'Unit III')}</span>
          <h2 class="slide-title">${escapeHtml(s.title)}</h2>
          ${s.subtitle ? `<p class="slide-subtitle">${escapeHtml(s.subtitle)}</p>` : ''}
        </div>

        <div style="flex:1; display:flex; flex-direction:column; justify-content:center; gap: 8px;">
          ${contentSection}
        </div>

        <div class="slide-footer">
          <span>${escapeHtml(s.takeaway || '')}</span>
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
      --text-muted: #64748B;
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
    .slide { position: absolute; inset: 0; padding: 36px 48px; display: none; flex-direction: column; justify-content: space-between; overflow-y: auto; }
    .slide.active { display: flex; }
    .slide-dark { background: linear-gradient(135deg, #0f172a 0%, #172554 100%); color: #f8fafc; }
    .slide-light { background: var(--bg-light); color: var(--text-dark); }
    .slide-tag { display: inline-block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; padding: 3px 10px; border-radius: 999px; background: rgba(20,125,139,0.12); color: var(--accent-teal); margin-bottom: 8px; }
    .slide-dark .slide-tag { background: rgba(231,168,62,0.15); color: var(--accent-amber); }
    .slide-title { font-size: 32px; font-weight: 800; line-height: 1.15; }
    .slide-subtitle { font-size: 16px; color: var(--text-muted); margin-top: 4px; }
    .slide-dark .slide-subtitle { color: #cbd5e1; }
    .card-box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 18px 22px; display: flex; flex-direction: column; box-shadow: 0 4px 12px rgba(0,0,0,0.04); }
    .slide-dark .card-box { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.12); }
    .content-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    .clean-list { list-style: none; display: flex; flex-direction: column; gap: 12px; font-size: 17px; line-height: 1.45; }
    .clean-list li { position: relative; padding-left: 22px; }
    .clean-list li::before { content: "•"; color: var(--accent-teal); font-size: 22px; position: absolute; left: 4px; top: -3px; font-weight: bold; }
    .slide-dark .clean-list li::before { color: var(--accent-amber); }
    .math-banner { background: #ffffff; border: 1.5px solid #cbd5e1; border-left: 4px solid var(--accent-teal); border-radius: 8px; padding: 10px 18px; text-align: center; font-size: 18px; margin-bottom: 10px; }
    .quiz-btn { text-align: left; padding: 12px 14px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; font-size: 15px; cursor: pointer; color: #0f172a; }
    .quiz-btn:hover { background: #e2e8f0; }
    .slide-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid rgba(0,0,0,0.08); font-size: 12px; color: var(--text-muted); font-weight: 500; gap: 12px; }
    .slide-dark .slide-footer { border-top-color: rgba(255,255,255,0.1); color: #94a3b8; }
    .nav-btn { background: var(--accent-teal); color: #fff; border: none; padding: 8px 18px; border-radius: 6px; font-size: 13px; font-weight: 700; cursor: pointer; }
    .nav-btn:disabled { opacity: 0.3; cursor: not-allowed; }
    .progress-bar-container { flex: 1; max-width: 450px; height: 6px; background: rgba(255,255,255,0.15); border-radius: 3px; overflow: hidden; margin: 0 20px; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent-teal), var(--accent-amber)); width: 0%; transition: width 0.25s ease; }
    #notes-drawer { position: fixed; bottom: 52px; left: 0; right: 0; background: rgba(15,23,42,0.97); border-top: 2px solid var(--accent-amber); color: #e2e8f0; padding: 16px 32px; font-size: 15px; line-height: 1.6; max-height: 200px; overflow-y: auto; transform: translateY(100%); transition: transform 0.25s ease; z-index: 40; }
    #notes-drawer.open { transform: translateY(0); }
    #overview-modal { position: fixed; inset: 0; background: rgba(9,14,23,0.94); z-index: 60; padding: 32px; display: none; overflow-y: auto; }
    #overview-modal.open { display: block; }
    .overview-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; max-width: 1400px; margin: 0 auto; }
    .overview-card { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 12px; cursor: pointer; }
    .overview-card:hover { border-color: var(--accent-amber); }
    .overview-card-num { font-size: 11px; color: var(--accent-amber); font-weight: 700; }
    .overview-card-title { font-size: 14px; font-weight: 700; color: #fff; margin: 4px 0; }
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
    <div style="font-weight:700; color:var(--accent-amber); font-size:12px; text-transform:uppercase; margin-bottom:4px;">Teacher Script, Demos &amp; Humour:</div>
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
          delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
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
