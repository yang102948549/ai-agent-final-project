import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROCESS_DIR = path.resolve(__dirname, '..');
const COMP_DIR = path.join(PROCESS_DIR, 'compositions');

const audioMeta = JSON.parse(fs.readFileSync(path.join(PROCESS_DIR, 'audio_meta.json'), 'utf8'));
const voiceDur = Object.fromEntries(audioMeta.voices.map((v) => [v.id, v.duration_s]));

// Exact 170.0s (2m 50s @ 30fps = 5,100 frames) timeline synced to 1.0x measured TTS
const SCENES = [
  { id: 'p01-opening', file: 'p01-opening.html', start: 0.0, dur: 8.5 },
  { id: 'p02-baseline', file: 'p02-baseline.html', start: 8.5, dur: 17.5 },
  { id: 'p03-workflow', file: 'p03-workflow.html', start: 26.0, dur: 16.0 },
  { id: 'p04-round1-branch', file: 'p04-round1-branch.html', start: 42.0, dur: 20.0 },
  { id: 'p05-round2-visual', file: 'p05-round2-visual.html', start: 62.0, dur: 20.0 },
  { id: 'p06-round3-writing', file: 'p06-round3-writing.html', start: 82.0, dur: 19.0 },
  { id: 'p07-round4-db-mobile', file: 'p07-round4-db-mobile.html', start: 101.0, dur: 20.5 },
  { id: 'p08-round5-trailer', file: 'p08-round5-trailer.html', start: 121.5, dur: 18.5 },
  { id: 'p09-metrics', file: 'p09-metrics.html', start: 140.0, dur: 18.0 },
  { id: 'p10-closing', file: 'p10-closing.html', start: 158.0, dur: 12.0 },
];

const AUDIO_CLIPS = [
  { id: 'p01', start: 0.4 },
  { id: 'p02a', start: 8.9 },
  { id: 'p02b', start: 16.9 },
  { id: 'p03a', start: 26.4 },
  { id: 'p03b', start: 34.3 },
  { id: 'p04a', start: 42.5 },
  { id: 'p04b', start: 51.6 },
  { id: 'p05a', start: 62.5 },
  { id: 'p05b', start: 72.2 },
  { id: 'p06a', start: 82.5 },
  { id: 'p06b', start: 91.2 },
  { id: 'p07a', start: 101.5 },
  { id: 'p07b', start: 110.4 },
  { id: 'p08a', start: 122.0 },
  { id: 'p08b', start: 131.3 },
  { id: 'p09a', start: 140.5 },
  { id: 'p09b', start: 149.8 },
  { id: 'p10', start: 158.6 },
];

const TOTAL_DUR = 170;

const FONT_CSS = `
    @font-face {
      font-family: "Pretendard";
      src: url("assets/fonts/PretendardVariable.woff2") format("woff2");
      font-weight: 100 900;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
`;

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ============================================================================
 * P01 — Opening (8.5s)
 * ========================================================================== */
function buildP01() {
  return `<template>
  <style>
${FONT_CSS}
    #root {
      position: absolute;
      inset: 0;
      background: #111111;
      font-family: "Pretendard", sans-serif;
      color: #ffffff;
      overflow: hidden;
    }
    .accent-line {
      position: absolute;
      left: 140px;
      top: 256px;
      width: 64px;
      height: 5px;
      border-radius: 3px;
      background: #2ca39f;
      transform-origin: left center;
    }
    .kicker {
      position: absolute;
      left: 140px;
      top: 286px;
      font-size: 26px;
      font-weight: 600;
      color: #79d2cf;
      letter-spacing: -0.01em;
    }
    .headline {
      position: absolute;
      left: 140px;
      top: 348px;
      width: 1640px;
      font-size: 64px;
      font-weight: 700;
      line-height: 1.32;
      letter-spacing: -0.03em;
      color: #f7f6f2;
      word-break: keep-all;
    }
    .meta-row {
      position: absolute;
      left: 140px;
      top: 590px;
      display: flex;
      align-items: center;
      gap: 20px;
      opacity: 0;
    }
    .meta-date {
      font-size: 26px;
      font-weight: 600;
      color: #d6d3cb;
      letter-spacing: -0.01em;
    }
    .meta-sep {
      width: 2px;
      height: 22px;
      background: #3d3c38;
    }
    .meta-stat {
      font-size: 24px;
      font-weight: 500;
      color: #9e9b93;
    }
    .tool-row {
      position: absolute;
      left: 140px;
      top: 672px;
      display: flex;
      gap: 16px;
    }
    .tool-pill {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 22px;
      background: #1b1b1a;
      border: 1.5px solid #32322f;
      border-radius: 999px;
      font-size: 22px;
      font-weight: 600;
      color: #eceae3;
      letter-spacing: -0.01em;
      opacity: 0;
    }
    .tool-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #2ca39f;
    }
    .fade-cover {
      position: absolute;
      inset: 0;
      background: #111111;
      opacity: 0;
      pointer-events: none;
    }
  </style>

  <div id="root" data-composition-id="p01-opening" data-width="1920" data-height="1080" data-duration="8.5">
    <div id="p01-line" class="accent-line"></div>
    <div id="p01-kicker" class="kicker">다른 곳의 하루 · 만든 과정</div>
    <div id="p01-head" class="headline" data-hold>수업 웹앱 ‘다른 곳의 하루’를,<br />AI와 대화하며 수정하고 다듬었습니다.</div>
    <div id="p01-meta" class="meta-row">
      <div class="meta-date">2026.11.25 – 11.30</div>
      <div class="meta-sep"></div>
      <div class="meta-stat">6일간 109커밋 · 앱 개선 38건 · 영상 수정 48건</div>
    </div>
    <div class="tool-row">
      <div id="p01-t1" class="tool-pill"><span class="tool-dot"></span>Codex</div>
      <div id="p01-t2" class="tool-pill"><span class="tool-dot"></span>Claude Code</div>
      <div id="p01-t3" class="tool-pill"><span class="tool-dot"></span>Antigravity</div>
      <div id="p01-t4" class="tool-pill"><span class="tool-dot"></span>Paseo</div>
    </div>
    <div id="p01-cover" class="fade-cover"></div>
  </div>

  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo('#p01-line', { scaleX: 0.35 }, { scaleX: 1, duration: 0.6, ease: 'power2.out' }, 0)
      .fromTo('#p01-head', { y: 8 }, { y: 0, duration: 0.6, ease: 'power2.out' }, 0)
      .fromTo('#p01-meta', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 1.6)
      .fromTo('#p01-t1', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 2.6)
      .fromTo('#p01-t2', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 3.0)
      .fromTo('#p01-t3', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 3.4)
      .fromTo('#p01-t4', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 3.8)
      .to('#p01-cover', { opacity: 1, duration: 0.45, ease: 'power1.inOut' }, 8.05);
    window.__timelines['p01-opening'] = tl;
    tl.seek(0);
  </script>
</template>`;
}

/* ============================================================================
 * P02 — Baseline: REC Codex (0-8.0s) + Original 5f5f7b9 Diagnosis (8.0-17.5s)
 * ========================================================================== */
function buildP02() {
  return `<template>
  <style>
${FONT_CSS}
    #root {
      position: absolute;
      inset: 0;
      background: #111111;
      font-family: "Pretendard", sans-serif;
      color: #111111;
      overflow: hidden;
    }
    .rec-layer {
      position: absolute;
      inset: 0;
      background: #111111;
      overflow: hidden;
      z-index: 20;
    }
    .rec-img {
      position: absolute;
      left: 0;
      top: 0;
      width: 1920px;
      height: 1080px;
      object-fit: cover;
      transform-origin: center center;
    }
    .rec-pill {
      position: absolute;
      left: 72px;
      top: 52px;
      display: flex;
      align-items: center;
      gap: 14px;
      background: rgba(17, 17, 17, 0.9);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
      z-index: 5;
    }
    .rec-dot {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: #e03e3e;
    }
    .rec-text { font-size: 22px; font-weight: 700; }
    .rec-sep { width: 1px; height: 18px; background: rgba(255, 255, 255, 0.3); }
    .rec-meta { font-size: 20px; font-weight: 500; color: #d7d5ce; }
    .rec-caption {
      position: absolute;
      left: 72px;
      bottom: 56px;
      background: rgba(17, 17, 17, 0.9);
      color: #ffffff;
      padding: 16px 28px;
      border-radius: 12px;
      font-size: 26px;
      font-weight: 600;
      letter-spacing: -0.02em;
      word-break: keep-all;
      border-left: 5px solid #2ca39f;
      z-index: 5;
    }

    /* Part 2: Baseline Diagnosis */
    .base-layer {
      position: absolute;
      inset: 0;
      background: #f4f3ef;
      opacity: 0;
      z-index: 10;
    }
    .base-top {
      position: absolute;
      left: 112px;
      top: 44px;
      width: 1696px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .base-kicker {
      font-size: 22px;
      font-weight: 700;
      color: #176a67;
      letter-spacing: -0.01em;
    }
    .base-badge {
      font-size: 19px;
      font-weight: 600;
      color: #3f3e3a;
      background: #e7e4dc;
      padding: 7px 16px;
      border-radius: 999px;
    }
    .base-title {
      position: absolute;
      left: 112px;
      top: 86px;
      font-size: 40px;
      font-weight: 700;
      color: #111111;
      letter-spacing: -0.025em;
      word-break: keep-all;
    }
    .base-frame {
      position: absolute;
      left: 320px;
      top: 168px;
      width: 1280px;
      height: 800px;
      border-radius: 14px;
      overflow: hidden;
      background: #ffffff;
      border: 1.5px solid #d5d2c8;
      box-shadow: 0 14px 36px rgba(17, 17, 17, 0.08);
    }
    .base-img {
      position: absolute;
      left: 0;
      top: 0;
      width: 1280px;
      height: 800px;
      object-fit: cover;
    }
    .path-pill {
      position: absolute;
      left: 24px;
      top: 22px;
      padding: 10px 20px;
      border-radius: 10px;
      font-size: 21px;
      font-weight: 700;
      color: #ffffff;
      z-index: 6;
    }
    .path-a { background: #111111; }
    .path-b { background: #176a67; opacity: 0; }
    .same-callout {
      position: absolute;
      right: 28px;
      bottom: 28px;
      background: rgba(17, 17, 17, 0.9);
      color: #ffffff;
      padding: 14px 22px;
      border-radius: 12px;
      border-left: 5px solid #e05252;
      font-size: 22px;
      font-weight: 600;
      word-break: keep-all;
      z-index: 8;
      opacity: 0;
    }
    .base-foot {
      position: absolute;
      left: 112px;
      bottom: 36px;
      width: 1696px;
      text-align: center;
      font-size: 24px;
      font-weight: 600;
      color: #3c3b37;
      word-break: keep-all;
    }
  </style>

  <div id="root" data-composition-id="p02-baseline" data-width="1920" data-height="1080" data-duration="17.5">
    <div id="p02-rec" class="rec-layer">
      <img id="p02-rec1" class="rec-img" src="assets/conv/10-assignment.png" alt="Codex 과제 분석" />
      <img id="p02-rec2" class="rec-img" src="assets/conv/12-recording-rules.png" alt="Codex 기록 검증 규칙" style="opacity:0;" />
      <div class="rec-pill">
        <span id="p02-dot" class="rec-dot"></span>
        <span class="rec-text">REC · 실제 작업 화면</span>
        <span class="rec-sep"></span>
        <span class="rec-meta">Codex Desktop · 2026-11-25</span>
      </div>
      <div id="p02-rcap1" class="rec-caption">① 과제 평가 기준 정리 — 코드를 고치기 전 출발선과 목표 확정</div>
      <div id="p02-rcap2" class="rec-caption" style="opacity:0;">② 작업 기록·전후 캡처·자동 검증 규칙부터 저장소에 수립</div>
    </div>

    <div id="p02-base" class="base-layer">
      <div class="base-top">
        <div class="base-kicker">01 기준선 진단</div>
        <div class="base-badge">원본 global-life-simulator (5f5f7b9)</div>
      </div>
      <div class="base-title">아침에 다른 선택을 해도, 낮과 저녁 장면은 똑같았습니다</div>
      <div class="base-frame">
        <img id="p02-ba" class="base-img" src="assets/screens/p02-baseline-a.png" alt="원본 아침 A 후 낮" />
        <img id="p02-bb" class="base-img" src="assets/screens/p02-baseline-b.png" alt="원본 아침 B 후 낮" style="opacity:0;" />
        <div id="p02-pa" class="path-pill path-a">아침 A 선택 뒤 낮 화면</div>
        <div id="p02-pb" class="path-pill path-b">아침 B 선택 뒤 낮 화면</div>
        <div id="p02-same" class="same-callout">제목 「떠날까, 남을까」 · A/B 선택지 모두 동일</div>
      </div>
      <div class="base-foot">선택이 하루를 실제로 바꾸도록, 시나리오·이미지·글쓰기·DB까지 전면 수정을 시작했습니다</div>
    </div>
  </div>

  <script>
    const tl = gsap.timeline({ paused: true });
    // Deterministic REC dot blink over 0..8s (16 cycles of 0.5s)
    for (let i = 0; i < 16; i++) {
      tl.to('#p02-dot', { opacity: i % 2 === 0 ? 0.22 : 1, duration: 0.25, ease: 'none' }, i * 0.5);
      tl.to('#p02-dot', { opacity: i % 2 === 0 ? 1 : 0.22, duration: 0.25, ease: 'none' }, i * 0.5 + 0.25);
    }
    tl.fromTo('#p02-rec1', { scale: 1.0 }, { scale: 1.02, duration: 4.0, ease: 'none' }, 0)
      .to('#p02-rec2', { opacity: 1, duration: 0.35, ease: 'power1.inOut' }, 3.8)
      .to('#p02-rcap1', { opacity: 0, duration: 0.25 }, 3.8)
      .to('#p02-rcap2', { opacity: 1, duration: 0.3 }, 4.0)
      .fromTo('#p02-rec2', { scale: 1.0 }, { scale: 1.02, duration: 4.2, ease: 'none' }, 3.8)
      // Switch to Part 2 Baseline Diagnosis at 7.9s
      .to('#p02-base', { opacity: 1, duration: 0.35, ease: 'power1.inOut' }, 7.9)
      .to('#p02-rec', { opacity: 0, duration: 0.35, ease: 'power1.inOut' }, 7.9)
      // Cross-compare A <-> B twice to make identical screen unmistakable
      .to('#p02-bb', { opacity: 1, duration: 0.35 }, 10.6)
      .to('#p02-pa', { opacity: 0, duration: 0.25 }, 10.6)
      .to('#p02-pb', { opacity: 1, duration: 0.3 }, 10.65)
      .to('#p02-same', { opacity: 1, duration: 0.4, ease: 'power2.out' }, 11.4)
      .to('#p02-bb', { opacity: 0, duration: 0.3 }, 13.4)
      .to('#p02-pb', { opacity: 0, duration: 0.25 }, 13.4)
      .to('#p02-pa', { opacity: 1, duration: 0.3 }, 13.45)
      .to('#p02-bb', { opacity: 1, duration: 0.3 }, 15.0)
      .to('#p02-pa', { opacity: 0, duration: 0.25 }, 15.0)
      .to('#p02-pb', { opacity: 1, duration: 0.3 }, 15.05);
    window.__timelines['p02-baseline'] = tl;
    tl.seek(0);
  </script>
</template>`;
}

/* ============================================================================
 * P03 — Workflow: 4 AI Tools Visual Guide (0-8.0s) + 5-Step Loop (8.0-16.0s)
 * ========================================================================== */
function buildP03() {
  return `<template>
  <style>
${FONT_CSS}
    #root {
      position: absolute;
      inset: 0;
      background: #111111;
      font-family: "Pretendard", sans-serif;
      color: #111111;
      overflow: hidden;
    }
    .rec-layer {
      position: absolute;
      inset: 0;
      background: #111111;
      overflow: hidden;
      z-index: 20;
    }
    .rec-img {
      position: absolute;
      left: 0;
      top: 0;
      width: 1920px;
      height: 1080px;
      object-fit: cover;
      transform-origin: center center;
    }
    .rec-pill {
      position: absolute;
      left: 72px;
      top: 52px;
      display: flex;
      align-items: center;
      gap: 14px;
      background: rgba(17, 17, 17, 0.9);
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      z-index: 5;
    }
    .rec-dot { width: 13px; height: 13px; border-radius: 50%; background: #e03e3e; }
    .rec-text { font-size: 22px; font-weight: 700; }
    .rec-sep { width: 1px; height: 18px; background: rgba(255, 255, 255, 0.3); }
    .rec-meta { font-size: 20px; font-weight: 500; color: #d7d5ce; }

    /* 4대 AI 도구 시각 안내 바 */
    .tools-dock {
      position: absolute;
      left: 72px;
      right: 72px;
      bottom: 48px;
      background: rgba(17, 17, 17, 0.92);
      border: 1.5px solid rgba(255, 255, 255, 0.14);
      border-radius: 16px;
      padding: 20px 26px;
      z-index: 8;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.42);
    }
    .tools-dock-head {
      font-size: 18px;
      font-weight: 700;
      color: #79d2cf;
      margin-bottom: 14px;
      letter-spacing: -0.01em;
    }
    .tools-grid {
      display: flex;
      gap: 16px;
    }
    .tool-card {
      flex: 1;
      background: #1b1b19;
      border: 1.5px solid #353531;
      border-radius: 12px;
      padding: 14px 18px;
      opacity: 0;
    }
    .tool-card-name {
      font-size: 22px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 5px;
    }
    .tool-card-role {
      font-size: 18px;
      font-weight: 500;
      color: #cfccc4;
      word-break: keep-all;
    }

    /* Part 2: 5-Step Loop */
    .loop-layer {
      position: absolute;
      inset: 0;
      background: #f4f3ef;
      opacity: 0;
      z-index: 10;
    }
    .loop-kicker {
      position: absolute;
      left: 112px;
      top: 116px;
      font-size: 22px;
      font-weight: 700;
      color: #176a67;
    }
    .loop-title {
      position: absolute;
      left: 112px;
      top: 158px;
      font-size: 46px;
      font-weight: 700;
      color: #111111;
      letter-spacing: -0.03em;
      word-break: keep-all;
    }
    .loop-sub {
      position: absolute;
      left: 112px;
      top: 230px;
      font-size: 24px;
      font-weight: 500;
      color: #55534d;
    }
    .loop-cards {
      position: absolute;
      left: 112px;
      top: 336px;
      width: 1696px;
      display: flex;
      gap: 20px;
    }
    .loop-card {
      flex: 1;
      background: #ffffff;
      border: 1.5px solid #d7d4ca;
      border-top: 6px solid #176a67;
      border-radius: 14px;
      padding: 28px 24px;
      height: 310px;
      box-shadow: 0 8px 22px rgba(17, 17, 17, 0.05);
      opacity: 0;
    }
    .loop-num {
      display: inline-block;
      font-size: 19px;
      font-weight: 700;
      color: #14635f;
      background: #e5f3f2;
      padding: 6px 14px;
      border-radius: 999px;
      margin-bottom: 20px;
    }
    .loop-name {
      font-size: 27px;
      font-weight: 700;
      color: #111111;
      line-height: 1.35;
      margin-bottom: 14px;
      word-break: keep-all;
    }
    .loop-desc {
      font-size: 20px;
      font-weight: 500;
      color: #4f4e48;
      line-height: 1.5;
      word-break: keep-all;
    }
    .pass-banner {
      position: absolute;
      left: 112px;
      bottom: 130px;
      width: 1696px;
      background: #ffffff;
      border: 1.5px solid #176a67;
      border-radius: 14px;
      padding: 22px 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      opacity: 0;
    }
    .pass-left {
      display: flex;
      align-items: center;
      gap: 18px;
    }
    .pass-chip {
      background: #176a67;
      color: #ffffff;
      font-size: 20px;
      font-weight: 700;
      padding: 8px 18px;
      border-radius: 8px;
    }
    .pass-text {
      font-size: 24px;
      font-weight: 600;
      color: #111111;
    }
    .pass-right {
      font-size: 21px;
      font-weight: 600;
      color: #176a67;
    }
  </style>

  <div id="root" data-composition-id="p03-workflow" data-width="1920" data-height="1080" data-duration="16">
    <div id="p03-rec" class="rec-layer">
      <img id="p03-img1" class="rec-img" src="assets/conv/01-request-deploy.png" alt="Codex 작업 화면" />
      <img id="p03-img2" class="rec-img" src="assets/conv/paseo-conti-v4-review.png" alt="Paseo 멀티 에이전트 협업" style="opacity:0;" />
      <div class="rec-pill">
        <span id="p03-dot" class="rec-dot"></span>
        <span class="rec-text">REC · 실제 작업 화면</span>
        <span class="rec-sep"></span>
        <span id="p03-rmeta" class="rec-meta">Codex Desktop &amp; Paseo 멀티 에이전트</span>
      </div>
      <div class="tools-dock">
        <div class="tools-dock-head">활용한 AI 개발·협업 도구 (4종)</div>
        <div class="tools-grid">
          <div id="p03-tc1" class="tool-card">
            <div class="tool-card-name">Codex</div>
            <div class="tool-card-role">과제 분석 · 작업 기록 · 자동 검증</div>
          </div>
          <div id="p03-tc2" class="tool-card">
            <div class="tool-card-name">Claude Code</div>
            <div class="tool-card-role">시나리오 분기 · UI 수정 · 영상 콘티</div>
          </div>
          <div id="p03-tc3" class="tool-card">
            <div class="tool-card-name">Antigravity</div>
            <div class="tool-card-role">실사 이미지 47장 · 영상 · TTS 제작</div>
          </div>
          <div id="p03-tc4" class="tool-card">
            <div class="tool-card-name">Paseo</div>
            <div class="tool-card-role">멀티 에이전트 분할 통합 작업창</div>
          </div>
        </div>
      </div>
    </div>

    <div id="p03-loop" class="loop-layer">
      <div class="loop-kicker">02 작업·검증 원칙</div>
      <div class="loop-title">모든 수정은 5단계 검증 루프를 거쳤습니다</div>
      <div class="loop-sub">코드 변경만으로 끝내지 않고, 전후 화면 비교와 라이브 배포 확인까지 한 묶음으로 기록했습니다</div>
      <div class="loop-cards">
        <div id="p03-l1" class="loop-card">
          <div class="loop-num">STEP 01</div>
          <div class="loop-name">수정 전 캡처</div>
          <div class="loop-desc">PC·모바일 기준 화면을 먼저 저장해 비교 근거 확보</div>
        </div>
        <div id="p03-l2" class="loop-card">
          <div class="loop-num">STEP 02</div>
          <div class="loop-name">대화·구현</div>
          <div class="loop-desc">에이전트와 요구사항을 다듬으며 코드·에셋 수정</div>
        </div>
        <div id="p03-l3" class="loop-card">
          <div class="loop-num">STEP 03</div>
          <div class="loop-name">자동 검증</div>
          <div class="loop-desc">validate.cjs · Playwright E2E로 96경로·오류 검사</div>
        </div>
        <div id="p03-l4" class="loop-card">
          <div class="loop-num">STEP 04</div>
          <div class="loop-name">후 육안 확인</div>
          <div class="loop-desc">수정 후 PNG를 직접 열어 잘림·정렬·가독성 점검</div>
        </div>
        <div id="p03-l5" class="loop-card">
          <div class="loop-num">STEP 05</div>
          <div class="loop-name">커밋·배포</div>
          <div class="loop-desc">실제 사이트 반영 뒤 라이브 화면과 체크리스트 갱신</div>
        </div>
      </div>
      <div id="p03-pass" class="pass-banner" data-hold>
        <div class="pass-left">
          <span class="pass-chip">PASS</span>
          <span class="pass-text">12 unique scenarios · 47 scenes · 94 choices · 96 complete paths</span>
        </div>
        <div class="pass-right">onischool.net/anotherday/ 라이브 확인</div>
      </div>
    </div>
  </div>

  <script>
    const tl = gsap.timeline({ paused: true });
    for (let i = 0; i < 16; i++) {
      tl.to('#p03-dot', { opacity: i % 2 === 0 ? 0.22 : 1, duration: 0.25, ease: 'none' }, i * 0.5);
      tl.to('#p03-dot', { opacity: i % 2 === 0 ? 1 : 0.22, duration: 0.25, ease: 'none' }, i * 0.5 + 0.25);
    }
    tl.fromTo('#p03-img1', { scale: 1.0 }, { scale: 1.02, duration: 3.6, ease: 'none' }, 0)
      .to('#p03-img2', { opacity: 1, duration: 0.35, ease: 'power1.inOut' }, 3.4)
      .fromTo('#p03-img2', { scale: 1.0 }, { scale: 1.02, duration: 4.6, ease: 'none' }, 3.4)
      // 4 AI Tool Cards reveal sequentially
      .fromTo('#p03-tc1', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.6)
      .to('#p03-tc1', { borderColor: '#2ca39f', duration: 0.3 }, 0.9)
      .fromTo('#p03-tc2', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 1.6)
      .to('#p03-tc2', { borderColor: '#2ca39f', duration: 0.3 }, 1.9)
      .fromTo('#p03-tc3', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 2.6)
      .to('#p03-tc3', { borderColor: '#2ca39f', duration: 0.3 }, 2.9)
      .fromTo('#p03-tc4', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 3.6)
      .to('#p03-tc4', { borderColor: '#2ca39f', duration: 0.3 }, 3.9)
      // Part 2: 5-step verification loop at 7.9s
      .to('#p03-loop', { opacity: 1, duration: 0.35, ease: 'power1.inOut' }, 7.9)
      .to('#p03-rec', { opacity: 0, duration: 0.35, ease: 'power1.inOut' }, 7.9)
      .fromTo('#p03-l1', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 8.3)
      .fromTo('#p03-l2', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 8.85)
      .fromTo('#p03-l3', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 9.4)
      .fromTo('#p03-l4', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 9.95)
      .fromTo('#p03-l5', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 10.5)
      .fromTo('#p03-pass', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 11.4);
    window.__timelines['p03-workflow'] = tl;
    tl.seek(0);
  </script>
</template>`;
}

/* ============================================================================
 * Shared Round Builder (P04, P05, P06, P07) — Agent Desktop 2-Pane UI
 * ========================================================================== */
function buildRoundScene(cfg) {
  const {
    compId,
    duration,
    stepNum,
    stepTitle,
    stepStat,
    winTools,
    progressPct,
    turn1Prompt,
    turn1AgentName,
    turn1Pass,
    turn1Lines,
    turn1BeforeImg,
    turn1AfterImg,
    turn1BeforeLabel,
    turn1AfterLabel,
    turn2Start,
    turn2Prompt,
    turn2AgentName,
    turn2Pass,
    turn2Lines,
    turn2Mode, // 'wipe' | 'mobile-pair'
    turn2BeforeImg,
    turn2AfterImg,
    turn2BeforeLabel,
    turn2AfterLabel,
    turn2Head,
    reasonText,
  } = cfg;

  const t1TypeStart = 0.4;
  const t1TypeEnd = 2.2;
  const t1Send = 2.4;
  const t1Agent = 3.0;
  const t1WipeStart = 3.6;
  const t1WipeEnd = 4.9;

  const t2TypeStart = turn2Start + 0.2;
  const t2TypeEnd = turn2Start + 2.0;
  const t2Send = turn2Start + 2.2;
  const t2Agent = turn2Start + 2.8;
  const t2Reveal = turn2Start + 3.2;
  const t2WipeStart = turn2Start + 3.6;
  const t2WipeEnd = turn2Start + 4.9;

  const stage2Html =
    turn2Mode === 'mobile-pair'
      ? `
        <div id="stage-2" class="stage-mobile">
          <div class="mob-head"><span>추가 수정</span>${escHtml(turn2Head)}</div>
          <div class="mob-grid">
            <div class="mob-card">
              <div class="mob-bar mob-bar-before">${escHtml(turn2BeforeLabel)}</div>
              <img src="${turn2BeforeImg}" alt="모바일 수정 전" />
            </div>
            <div class="mob-card">
              <div class="mob-bar mob-bar-after">${escHtml(turn2AfterLabel)}</div>
              <img src="${turn2AfterImg}" alt="모바일 수정 후" />
            </div>
          </div>
        </div>`
      : `
        <div id="stage-2" class="stage-wipe" style="opacity:0;">
          <img class="screen-img" src="${turn2BeforeImg}" alt="2차 수정 전" />
          <div id="after-layer-2" class="after-layer">
            <img class="screen-img" src="${turn2AfterImg}" alt="2차 수정 후" />
          </div>
          <div id="wipe-line-2" class="wipe-line"></div>
          <div id="badge-b2" class="badge badge-before">${escHtml(turn2BeforeLabel)}</div>
          <div id="badge-a2" class="badge badge-after" style="${cfg.turn2BadgeBottom ? 'top:auto;bottom:16px;' : ''}">${escHtml(turn2AfterLabel)}</div>
        </div>`;

  const stage2Anim =
    turn2Mode === 'mobile-pair'
      ? `
      .to('#stage-1', { opacity: 0, duration: 0.35, ease: 'power1.inOut' }, ${t2Reveal})
      .to('#stage-2', { opacity: 1, duration: 0.45, ease: 'power2.out' }, ${t2Reveal + 0.1})`
      : `
      .to('#stage-1', { opacity: 0, duration: 0.3, ease: 'power1.inOut' }, ${t2Reveal})
      .to('#stage-2', { opacity: 1, duration: 0.3, ease: 'power1.inOut' }, ${t2Reveal})
      .to('#wipe-line-2', { opacity: 1, duration: 0.12 }, ${t2WipeStart})
      .fromTo('#after-layer-2', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: ${(t2WipeEnd - t2WipeStart).toFixed(2)}, ease: 'power2.inOut' }, ${t2WipeStart})
      .fromTo('#wipe-line-2', { x: 0 }, { x: 1104, duration: ${(t2WipeEnd - t2WipeStart).toFixed(2)}, ease: 'power2.inOut' }, ${t2WipeStart})
      .to('#badge-a2', { opacity: 1, duration: 0.25 }, ${t2WipeStart + 0.35})
      .to('#badge-b2', { opacity: 0, duration: 0.25 }, ${t2WipeEnd - 0.15})
      .to('#wipe-line-2', { opacity: 0, duration: 0.2 }, ${t2WipeEnd})`;

  return `<template>
  <style>
${FONT_CSS}
    #root {
      position: absolute;
      inset: 0;
      background: #f4f3ef;
      font-family: "Pretendard", sans-serif;
      color: #111111;
      overflow: hidden;
    }
    .topbar { position: absolute; left: 96px; top: 28px; width: 1728px; height: 36px; }
    .topbar-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .step-label { font-size: 20px; font-weight: 600; color: #4a4a4a; letter-spacing: -0.02em; }
    .step-label strong { color: #111111; margin-right: 10px; }
    .step-stat { font-size: 19px; font-weight: 700; color: #176a67; letter-spacing: -0.01em; }
    .progress-track { position: relative; width: 100%; height: 3px; background: #e1ded6; border-radius: 2px; overflow: hidden; }
    .progress-fill { position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: #176a67; transform-origin: left center; }

    .desktop-win {
      position: absolute; left: 96px; top: 76px; width: 1728px; height: 944px;
      background: #ffffff; border: 1px solid #d8d5cc; border-radius: 16px;
      box-shadow: 0 14px 36px rgba(17, 17, 17, 0.07); overflow: hidden;
    }
    .win-bar {
      position: absolute; left: 0; top: 0; width: 1728px; height: 48px;
      background: #faf9f6; border-bottom: 1px solid #eceae3;
      display: flex; align-items: center; justify-content: space-between; padding: 0 22px;
    }
    .win-left { display: flex; align-items: center; gap: 14px; }
    .dots { display: flex; gap: 7px; }
    .dot { width: 11px; height: 11px; border-radius: 50%; background: #d5d2c9; }
    .win-title { font-size: 17px; font-weight: 600; color: #2b2b2b; }
    .win-env { font-size: 15px; font-weight: 600; color: #176a67; background: #e7f3f2; padding: 4px 14px; border-radius: 999px; }

    .chat-pane {
      position: absolute; left: 0; top: 48px; width: 560px; height: 896px;
      background: #fdfcfa; border-right: 1px solid #eceae3;
    }
    .chat-thread {
      position: absolute; left: 24px; top: 22px; width: 512px; height: 696px;
      display: flex; flex-direction: column; gap: 14px;
    }
    .msg-user {
      align-self: flex-end; max-width: 472px; background: #111111; color: #ffffff;
      padding: 15px 19px; border-radius: 16px 16px 4px 16px;
      font-size: 21px; font-weight: 500; line-height: 1.46; letter-spacing: -0.02em;
      word-break: keep-all; opacity: 0;
    }
    .msg-agent {
      align-self: flex-start; width: 492px; background: #ffffff;
      border: 1px solid #e4e1d8; border-left: 4px solid #176a67;
      border-radius: 6px 14px 14px 14px; padding: 14px 17px; opacity: 0;
    }
    .agent-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 7px; }
    .agent-name { font-size: 15px; font-weight: 700; color: #176a67; }
    .pass-pill { font-size: 14px; font-weight: 700; color: #14635f; background: #e5f3f2; padding: 3px 10px; border-radius: 999px; }
    .agent-lines { font-size: 19px; font-weight: 500; color: #222222; line-height: 1.48; letter-spacing: -0.02em; word-break: keep-all; }

    .prompt-box {
      position: absolute; left: 24px; bottom: 22px; width: 512px; height: 132px;
      background: #ffffff; border: 1.5px solid #cbc7bc; border-radius: 14px;
      padding: 14px 16px; box-shadow: 0 4px 14px rgba(17, 17, 17, 0.04); opacity: 0;
    }
    .prompt-meta { font-size: 14px; font-weight: 600; color: #615f59; margin-bottom: 7px; }
    .prompt-text-wrap {
      width: 428px; height: 74px; font-size: 20px; font-weight: 500; color: #111111;
      line-height: 1.42; letter-spacing: -0.02em; word-break: keep-all;
    }
    .cursor { display: inline-block; width: 2.5px; height: 22px; background: #176a67; vertical-align: -4px; margin-left: 2px; }
    .send-btn {
      position: absolute; right: 14px; bottom: 14px; width: 40px; height: 40px;
      border-radius: 50%; background: #e5e2da; display: flex; align-items: center; justify-content: center;
    }

    .preview-pane { position: absolute; left: 560px; top: 48px; width: 1168px; height: 896px; background: #f6f5f0; }
    .stage-wipe {
      position: absolute; left: 32px; top: 26px; width: 1104px; height: 690px;
      border-radius: 12px; overflow: hidden; background: #ffffff;
      border: 1px solid #d8d5cc; box-shadow: 0 8px 24px rgba(17, 17, 17, 0.06);
    }
    .screen-img { position: absolute; left: 0; top: 0; width: 1104px; height: 690px; object-fit: cover; }
    .after-layer { position: absolute; inset: 0; clip-path: inset(0 100% 0 0); }
    .wipe-line { position: absolute; left: 0; top: 0; width: 4px; height: 690px; background: #176a67; opacity: 0; }
    .badge { position: absolute; top: 16px; padding: 8px 16px; border-radius: 8px; font-size: 18px; font-weight: 700; }
    .badge-before { left: 16px; background: rgba(17, 17, 17, 0.86); color: #ffffff; }
    .badge-after { right: 16px; background: #176a67; color: #ffffff; opacity: 0; }

    /* Mobile 2-card side-by-side */
    .stage-mobile {
      position: absolute; left: 32px; top: 26px; width: 1104px; height: 690px; opacity: 0;
    }
    .mob-head {
      font-size: 23px; font-weight: 700; color: #111111; margin-bottom: 14px; letter-spacing: -0.02em;
    }
    .mob-head span {
      display: inline-block; background: #e5f3f2; color: #14635f; font-size: 16px;
      padding: 4px 12px; border-radius: 999px; margin-right: 10px; vertical-align: 2px;
    }
    .mob-grid { display: flex; justify-content: center; gap: 64px; }
    .mob-card {
      width: 390px; height: 632px; background: #ffffff; border: 1.5px solid #d6d3ca;
      border-radius: 18px; overflow: hidden; box-shadow: 0 10px 26px rgba(17, 17, 17, 0.08);
    }
    .mob-bar {
      height: 44px; display: flex; align-items: center; justify-content: center;
      font-size: 17px; font-weight: 700; color: #ffffff;
    }
    .mob-bar-before { background: #262624; }
    .mob-bar-after { background: #176a67; }
    .mob-card img { display: block; width: 390px; height: 588px; object-fit: cover; object-position: center bottom; }

    .reason-bar {
      position: absolute; left: 32px; bottom: 24px; width: 1104px; height: 120px;
      background: #ffffff; border: 1px solid #d8d5cc; border-radius: 12px;
      padding: 18px 26px; display: flex; align-items: center; gap: 20px; opacity: 0;
    }
    .reason-pill {
      flex-shrink: 0; background: #e5f3f2; color: #14635f;
      font-size: 18px; font-weight: 700; padding: 8px 16px; border-radius: 8px;
    }
    .reason-text { font-size: 23px; font-weight: 600; color: #111111; line-height: 1.45; letter-spacing: -0.02em; word-break: keep-all; }
  </style>

  <div id="root" data-composition-id="${compId}" data-width="1920" data-height="1080" data-duration="${duration}">
    <div class="topbar">
      <div class="topbar-row">
        <div class="step-label"><strong>${escHtml(stepNum)}</strong>${escHtml(stepTitle)}</div>
        <div class="step-stat">${escHtml(stepStat)}</div>
      </div>
      <div class="progress-track"><div id="prog-fill" class="progress-fill"></div></div>
    </div>

    <div class="desktop-win">
      <div class="win-bar">
        <div class="win-left">
          <div class="dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>
          <div class="win-title">다른 곳의 하루 · Agent Workspace</div>
        </div>
        <div class="win-env">${escHtml(winTools)}</div>
      </div>

      <div class="chat-pane">
        <div class="chat-thread">
          <div id="u1" class="msg-user">${escHtml(turn1Prompt)}</div>
          <div id="a1" class="msg-agent">
            <div class="agent-head"><span class="agent-name">${escHtml(turn1AgentName)}</span><span class="pass-pill">${escHtml(turn1Pass)}</span></div>
            <div class="agent-lines">${turn1Lines.map((l) => escHtml(l)).join('<br />')}</div>
          </div>
          <div id="u2" class="msg-user">${escHtml(turn2Prompt)}</div>
          <div id="a2" class="msg-agent">
            <div class="agent-head"><span class="agent-name">${escHtml(turn2AgentName)}</span><span class="pass-pill">${escHtml(turn2Pass)}</span></div>
            <div class="agent-lines">${turn2Lines.map((l) => escHtml(l)).join('<br />')}</div>
          </div>
        </div>
        <div id="prompt-box" class="prompt-box">
          <div id="prompt-meta" class="prompt-meta">실제 AI 요청 입력</div>
          <div class="prompt-text-wrap"><span id="typed-text"></span><span id="caret" class="cursor"></span></div>
          <div id="send-btn" class="send-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 19V5M12 5L6 11M12 5L18 11" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <div class="preview-pane">
        <div id="stage-1" class="stage-wipe">
          <img class="screen-img" src="${turn1BeforeImg}" alt="1차 수정 전" />
          <div id="after-layer-1" class="after-layer">
            <img class="screen-img" src="${turn1AfterImg}" alt="1차 수정 후" />
          </div>
          <div id="wipe-line-1" class="wipe-line"></div>
          <div id="badge-b1" class="badge badge-before">${escHtml(turn1BeforeLabel)}</div>
          <div id="badge-a1" class="badge badge-after">${escHtml(turn1AfterLabel)}</div>
        </div>
${stage2Html}
        <div id="reason-bar" class="reason-bar">
          <div class="reason-pill">바꾼 이유</div>
          <div class="reason-text">${escHtml(reasonText)}</div>
        </div>
      </div>
    </div>
  </div>

  <script>
    const P1 = ${JSON.stringify(turn1Prompt)};
    const P2 = ${JSON.stringify(turn2Prompt)};
    const typedEl = document.getElementById('typed-text');
    const metaEl = document.getElementById('prompt-meta');
    const caretEl = document.getElementById('caret');

    function syncTyping() {
      const t = tl.time();
      if (t >= ${t1TypeStart} && t < ${t1Send}) {
        metaEl.textContent = '1차 수정 요청';
        const p = Math.min(1, Math.max(0, (t - ${t1TypeStart}) / ${(t1TypeEnd - t1TypeStart).toFixed(2)}));
        typedEl.textContent = P1.slice(0, Math.floor(p * P1.length));
        caretEl.style.opacity = '1';
      } else if (t >= ${t2TypeStart} && t < ${t2Send}) {
        metaEl.textContent = '추가 수정 요청';
        const p = Math.min(1, Math.max(0, (t - ${t2TypeStart}) / ${(t2TypeEnd - t2TypeStart).toFixed(2)}));
        typedEl.textContent = P2.slice(0, Math.floor(p * P2.length));
        caretEl.style.opacity = '1';
      } else {
        metaEl.textContent = '실제 AI 요청 입력';
        typedEl.textContent = '';
        caretEl.style.opacity = '0.25';
      }
    }

    const tl = gsap.timeline({ paused: true, onUpdate: syncTyping });
    tl.fromTo('#prog-fill', { scaleX: ${progressPct[0]} }, { scaleX: ${progressPct[1]}, duration: ${duration}, ease: 'none' }, 0)
      .fromTo('#prompt-box', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.15)
      .to('#send-btn', { backgroundColor: '#176a67', duration: 0.2 }, ${t1TypeEnd})
      .to('#send-btn', { scale: 0.88, duration: 0.1 }, ${t1Send - 0.08})
      .to('#send-btn', { scale: 1, backgroundColor: '#e5e2da', duration: 0.2 }, ${t1Send + 0.04})
      .fromTo('#u1', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, ${t1Send})
      .fromTo('#a1', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, ${t1Agent})
      .to('#wipe-line-1', { opacity: 1, duration: 0.12 }, ${t1WipeStart})
      .fromTo('#after-layer-1', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: ${(t1WipeEnd - t1WipeStart).toFixed(2)}, ease: 'power2.inOut' }, ${t1WipeStart})
      .fromTo('#wipe-line-1', { x: 0 }, { x: 1104, duration: ${(t1WipeEnd - t1WipeStart).toFixed(2)}, ease: 'power2.inOut' }, ${t1WipeStart})
      .to('#badge-a1', { opacity: 1, duration: 0.25 }, ${t1WipeStart + 0.35})
      .to('#badge-b1', { opacity: 0, duration: 0.25 }, ${t1WipeEnd - 0.15})
      .to('#wipe-line-1', { opacity: 0, duration: 0.2 }, ${t1WipeEnd})
      .fromTo('#reason-bar', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, ${t1WipeEnd + 0.2})
      // Turn 2
      .to('#send-btn', { backgroundColor: '#176a67', duration: 0.2 }, ${t2TypeEnd})
      .to('#send-btn', { scale: 0.88, duration: 0.1 }, ${t2Send - 0.08})
      .to('#send-btn', { scale: 1, backgroundColor: '#e5e2da', duration: 0.2 }, ${t2Send + 0.04})
      .fromTo('#u2', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, ${t2Send})
      .fromTo('#a2', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, ${t2Agent})
${stage2Anim};
    window.__timelines[${JSON.stringify(compId)}] = tl;
    tl.seek(0);
    syncTyping();
  </script>
</template>`;
}

/* ============================================================================
 * P08 — Round 5: Trailer v1 -> Veo Clips -> v2 -> v4-kofi (18.5s)
 * ========================================================================== */
function buildP08() {
  const P1 = '12명 나열 초안을 학생 또래 코피 시점과 움직이는 인물 영상으로 다시 짜자.';
  const P2 = '흐리던 확대 화면은 전체 화면 고화질로 다시 찍고, AI 나레이션까지 입혀 완성하자.';
  return `<template>
  <style>
${FONT_CSS}
    #root {
      position: absolute; inset: 0; background: #f4f3ef;
      font-family: "Pretendard", sans-serif; color: #111111; overflow: hidden;
    }
    .topbar { position: absolute; left: 96px; top: 28px; width: 1728px; height: 36px; }
    .topbar-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
    .step-label { font-size: 20px; font-weight: 600; color: #4a4a4a; letter-spacing: -0.02em; }
    .step-label strong { color: #111111; margin-right: 10px; }
    .step-stat { font-size: 19px; font-weight: 700; color: #176a67; }
    .progress-track { position: relative; width: 100%; height: 3px; background: #e1ded6; border-radius: 2px; overflow: hidden; }
    .progress-fill { position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: #176a67; transform-origin: left center; }

    .desktop-win {
      position: absolute; left: 96px; top: 76px; width: 1728px; height: 944px;
      background: #ffffff; border: 1px solid #d8d5cc; border-radius: 16px;
      box-shadow: 0 14px 36px rgba(17, 17, 17, 0.07); overflow: hidden;
    }
    .win-bar {
      position: absolute; left: 0; top: 0; width: 1728px; height: 48px;
      background: #faf9f6; border-bottom: 1px solid #eceae3;
      display: flex; align-items: center; justify-content: space-between; padding: 0 22px;
    }
    .win-left { display: flex; align-items: center; gap: 14px; }
    .dots { display: flex; gap: 7px; }
    .dot { width: 11px; height: 11px; border-radius: 50%; background: #d5d2c9; }
    .win-title { font-size: 17px; font-weight: 600; color: #2b2b2b; }
    .win-env { font-size: 15px; font-weight: 600; color: #176a67; background: #e7f3f2; padding: 4px 14px; border-radius: 999px; }

    .chat-pane {
      position: absolute; left: 0; top: 48px; width: 560px; height: 896px;
      background: #fdfcfa; border-right: 1px solid #eceae3;
    }
    .chat-thread {
      position: absolute; left: 24px; top: 22px; width: 512px; height: 696px;
      display: flex; flex-direction: column; gap: 14px;
    }
    .msg-user {
      align-self: flex-end; max-width: 472px; background: #111111; color: #ffffff;
      padding: 15px 19px; border-radius: 16px 16px 4px 16px;
      font-size: 21px; font-weight: 500; line-height: 1.46; word-break: keep-all; opacity: 0;
    }
    .msg-agent {
      align-self: flex-start; width: 492px; background: #ffffff;
      border: 1px solid #e4e1d8; border-left: 4px solid #176a67;
      border-radius: 6px 14px 14px 14px; padding: 14px 17px; opacity: 0;
    }
    .agent-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 7px; }
    .agent-name { font-size: 15px; font-weight: 700; color: #176a67; }
    .pass-pill { font-size: 14px; font-weight: 700; color: #14635f; background: #e5f3f2; padding: 3px 10px; border-radius: 999px; }
    .agent-lines { font-size: 19px; font-weight: 500; color: #222222; line-height: 1.48; word-break: keep-all; }
    .prompt-box {
      position: absolute; left: 24px; bottom: 22px; width: 512px; height: 132px;
      background: #ffffff; border: 1.5px solid #cbc7bc; border-radius: 14px;
      padding: 14px 16px; opacity: 0;
    }
    .prompt-meta { font-size: 14px; font-weight: 600; color: #615f59; margin-bottom: 7px; }
    .prompt-text-wrap { width: 428px; height: 74px; font-size: 20px; font-weight: 500; color: #111111; line-height: 1.42; word-break: keep-all; }
    .cursor { display: inline-block; width: 2.5px; height: 22px; background: #176a67; vertical-align: -4px; margin-left: 2px; }
    .send-btn {
      position: absolute; right: 14px; bottom: 14px; width: 40px; height: 40px;
      border-radius: 50%; background: #e5e2da; display: flex; align-items: center; justify-content: center;
    }

    .preview-pane { position: absolute; left: 560px; top: 48px; width: 1168px; height: 896px; background: #f6f5f0; }
    .video-stage {
      position: absolute; left: 32px; top: 26px; width: 1104px; height: 690px;
      border-radius: 12px; overflow: hidden; background: #111111;
      border: 1px solid #d8d5cc; box-shadow: 0 8px 24px rgba(17, 17, 17, 0.08);
    }
    .vid-full {
      position: absolute; left: 0; top: 0; width: 1104px; height: 690px; object-fit: cover;
    }
    .veo-stage {
      position: absolute; inset: 0; background: #141413;
      display: flex; align-items: center; justify-content: center; gap: 42px;
      opacity: 0;
    }
    .veo-card {
      position: relative; width: 432px; height: 576px; border-radius: 12px; overflow: hidden;
      border: 1.5px solid #2e2e2b; background: #000000;
    }
    .veo-vid { position: absolute; inset: 0; width: 432px; height: 576px; object-fit: cover; }
    .veo-cap {
      position: absolute; left: 14px; bottom: 14px; background: rgba(17, 17, 17, 0.85);
      color: #ffffff; padding: 7px 14px; border-radius: 8px; font-size: 18px; font-weight: 600;
    }
    .badge { position: absolute; top: 16px; padding: 8px 16px; border-radius: 8px; font-size: 18px; font-weight: 700; z-index: 12; }
    .badge-before { left: 16px; background: rgba(17, 17, 17, 0.86); color: #ffffff; }
    .badge-after { right: 16px; background: #176a67; color: #ffffff; opacity: 0; }
    .wipe-line { position: absolute; left: 0; top: 0; width: 4px; height: 690px; background: #2ca39f; z-index: 15; opacity: 0; }

    .reason-bar {
      position: absolute; left: 32px; bottom: 24px; width: 1104px; height: 120px;
      background: #ffffff; border: 1px solid #d8d5cc; border-radius: 12px;
      padding: 18px 26px; display: flex; align-items: center; gap: 20px; opacity: 0;
    }
    .reason-pill { flex-shrink: 0; background: #e5f3f2; color: #14635f; font-size: 18px; font-weight: 700; padding: 8px 16px; border-radius: 8px; }
    .reason-text { font-size: 23px; font-weight: 600; color: #111111; line-height: 1.45; word-break: keep-all; }
  </style>

  <div id="root" data-composition-id="p08-round5-trailer" data-width="1920" data-height="1080" data-duration="18.5">
    <div class="topbar">
      <div class="topbar-row">
        <div class="step-label"><strong>07 개선 5/5</strong>소개 영상까지 4번 수정해 완성</div>
        <div class="step-stat">트레일러 v1 → v4 (69.5s · 12.69Mbps · TTS)</div>
      </div>
      <div class="progress-track"><div id="prog-fill" class="progress-fill"></div></div>
    </div>

    <div class="desktop-win">
      <div class="win-bar">
        <div class="win-left">
          <div class="dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>
          <div class="win-title">다른 곳의 하루 · Agent Workspace</div>
        </div>
        <div class="win-env">Antigravity · Claude Code · HyperFrames</div>
      </div>

      <div class="chat-pane">
        <div class="chat-thread">
          <div id="u1" class="msg-user">${escHtml(P1)}</div>
          <div id="a1" class="msg-agent">
            <div class="agent-head"><span class="agent-name">Antigravity · Claude Code</span><span class="pass-pill">Veo 3.1 PASS</span></div>
            <div class="agent-lines">✓ 또래 학생 코피(13살) B안 콘티 전환<br />✓ Google Flow Veo 무음 클립 제작</div>
          </div>
          <div id="u2" class="msg-user">${escHtml(P2)}</div>
          <div id="a2" class="msg-agent">
            <div class="agent-head"><span class="agent-name">Antigravity · HyperFrames</span><span class="pass-pill">v4 · 12.69Mbps</span></div>
            <div class="agent-lines">✓ 2880×1800 PNG 전체 화면 재녹화<br />✓ Gemini TTS(Charon) 14클립 완료</div>
          </div>
        </div>
        <div id="prompt-box" class="prompt-box">
          <div id="prompt-meta" class="prompt-meta">실제 AI 요청 입력</div>
          <div class="prompt-text-wrap"><span id="typed-text"></span><span id="caret" class="cursor"></span></div>
          <div id="send-btn" class="send-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 19V5M12 5L6 11M12 5L18 11" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
        </div>
      </div>

      <div class="preview-pane">
        <div class="video-stage">
          <!-- Turn 1A: v1 cut (0..4.2s) -->
          <video id="vid-v1" class="clip vid-full" src="assets/clips/trailer-v1-cut.mp4" data-start="0" data-duration="4.2" data-track-index="0" muted></video>
          <div id="b-v1" class="badge badge-before">BEFORE · 트레일러 v1 (12명 나열)</div>

          <!-- Turn 1B: Veo Clips Kofi + Sione (4.0..9.6s) -->
          <div id="veo-stage" class="veo-stage">
            <div class="veo-card">
              <video id="vid-kofi" class="clip veo-vid" src="assets/clips/kofi-clip.mp4" data-start="4.0" data-duration="5.6" data-track-index="1" muted></video>
              <div class="veo-cap">가나 · 13살 코피 (Veo 3.1)</div>
            </div>
            <div class="veo-card">
              <video id="vid-sione" class="clip veo-vid" src="assets/clips/sione-clip.mp4" data-start="4.0" data-duration="5.6" data-track-index="2" muted></video>
              <div class="veo-cap">투발루 · 시오네 무음 재촬영</div>
            </div>
          </div>
          <div id="b-veo" class="badge badge-after">AFTER · 코피 시점 + Veo 인물 영상</div>

          <!-- Turn 2A: v2 cut (9.4..14.0s) -->
          <video id="vid-v2" class="clip vid-full" src="assets/clips/trailer-v2-cut.mp4" data-start="9.4" data-duration="4.6" data-track-index="3" muted></video>
          <div id="b-v2" class="badge badge-before" style="opacity:0;">BEFORE · v2 (축소·흐린 앱 화면)</div>

          <!-- Turn 2B: v4-kofi cut with wipe (12.2..18.5s) -->
          <video id="vid-v4" class="clip vid-full" src="assets/clips/trailer-v4-cut.mp4" data-start="12.2" data-duration="6.3" data-track-index="4" muted style="clip-path: inset(0 100% 0 0);"></video>
          <div id="wipe-v4" class="wipe-line"></div>
          <div id="b-v4" class="badge badge-after">AFTER · v4 전체 화면 고화질 + AI 나레이션</div>
        </div>

        <div id="reason-bar" class="reason-bar">
          <div class="reason-pill">바꾼 이유</div>
          <div class="reason-text">앱뿐 아니라 소개 영상도 첫 초안에 머물지 않고, 처음 보는 학생·교사의 시선으로 48차례 수정했습니다.</div>
        </div>
      </div>
    </div>
  </div>

  <script>
    const P1 = ${JSON.stringify(P1)};
    const P2 = ${JSON.stringify(P2)};
    const typedEl = document.getElementById('typed-text');
    const metaEl = document.getElementById('prompt-meta');
    const caretEl = document.getElementById('caret');

    function syncTyping() {
      const t = tl.time();
      if (t >= 0.4 && t < 2.4) {
        metaEl.textContent = '1차 수정 요청';
        const p = Math.min(1, Math.max(0, (t - 0.4) / 1.8));
        typedEl.textContent = P1.slice(0, Math.floor(p * P1.length));
        caretEl.style.opacity = '1';
      } else if (t >= 9.6 && t < 11.6) {
        metaEl.textContent = '추가 수정 요청';
        const p = Math.min(1, Math.max(0, (t - 9.6) / 1.8));
        typedEl.textContent = P2.slice(0, Math.floor(p * P2.length));
        caretEl.style.opacity = '1';
      } else {
        metaEl.textContent = '실제 AI 요청 입력';
        typedEl.textContent = '';
        caretEl.style.opacity = '0.25';
      }
    }

    const tl = gsap.timeline({ paused: true, onUpdate: syncTyping });
    tl.fromTo('#prog-fill', { scaleX: 0.72 }, { scaleX: 0.88, duration: 18.5, ease: 'none' }, 0)
      .fromTo('#prompt-box', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.15)
      .to('#send-btn', { backgroundColor: '#176a67', duration: 0.2 }, 2.2)
      .to('#send-btn', { scale: 0.88, duration: 0.1 }, 2.32)
      .to('#send-btn', { scale: 1, backgroundColor: '#e5e2da', duration: 0.2 }, 2.44)
      .fromTo('#u1', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 2.4)
      .fromTo('#a1', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 3.0)
      // Show Veo pair at 4.0s
      .to('#b-v1', { opacity: 0, duration: 0.2 }, 3.95)
      .to('#veo-stage', { opacity: 1, duration: 0.35, ease: 'power1.inOut' }, 4.0)
      .to('#b-veo', { opacity: 1, duration: 0.3 }, 4.15)
      .fromTo('#reason-bar', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 4.8)
      // Turn 2 at 9.4s
      .to('#veo-stage', { opacity: 0, duration: 0.25 }, 9.35)
      .to('#b-veo', { opacity: 0, duration: 0.25 }, 9.35)
      .to('#b-v2', { opacity: 1, duration: 0.3 }, 9.5)
      .to('#send-btn', { backgroundColor: '#176a67', duration: 0.2 }, 11.4)
      .to('#send-btn', { scale: 0.88, duration: 0.1 }, 11.52)
      .to('#send-btn', { scale: 1, backgroundColor: '#e5e2da', duration: 0.2 }, 11.64)
      .fromTo('#u2', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 11.6)
      .fromTo('#a2', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 12.1)
      // Wipe v2 -> v4-kofi at 12.6..13.8s
      .to('#wipe-v4', { opacity: 1, duration: 0.12 }, 12.6)
      .fromTo('#vid-v4', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power2.inOut' }, 12.6)
      .fromTo('#wipe-v4', { x: 0 }, { x: 1104, duration: 1.2, ease: 'power2.inOut' }, 12.6)
      .to('#b-v4', { opacity: 1, duration: 0.25 }, 12.95)
      .to('#b-v2', { opacity: 0, duration: 0.2 }, 13.65)
      .to('#wipe-v4', { opacity: 0, duration: 0.2 }, 13.8);
    window.__timelines['p08-round5-trailer'] = tl;
    tl.seek(0);
    syncTyping();
  </script>
</template>`;
}

/* ============================================================================
 * P09 — Metrics Count-Up Animation + Live Architecture Strip (18.0s)
 * ========================================================================== */
function buildP09() {
  return `<template>
  <style>
${FONT_CSS}
    #root {
      position: absolute; inset: 0; background: #f4f3ef;
      font-family: "Pretendard", sans-serif; color: #111111; overflow: hidden;
    }
    .head {
      position: absolute; left: 108px; top: 68px; width: 1704px;
      display: flex; justify-content: space-between; align-items: flex-end;
    }
    .kicker { font-size: 22px; font-weight: 700; color: #176a67; margin-bottom: 10px; }
    .title { font-size: 46px; font-weight: 700; color: #111111; letter-spacing: -0.03em; word-break: keep-all; }
    .period-pill {
      font-size: 21px; font-weight: 600; color: #14635f; background: #e5f3f2;
      padding: 10px 20px; border-radius: 999px;
    }

    .cards-grid {
      position: absolute; left: 108px; top: 214px; width: 1704px;
      display: flex; gap: 24px;
    }
    .m-card {
      flex: 1; background: #ffffff; border: 1.5px solid #d7d4ca;
      border-top: 6px solid #176a67; border-radius: 16px;
      padding: 32px 28px; height: 368px;
      box-shadow: 0 10px 28px rgba(17, 17, 17, 0.05);
      display: flex; flex-direction: column; justify-content: space-between;
      opacity: 0;
    }
    .m-label { font-size: 21px; font-weight: 700; color: #525049; }
    .m-big {
      font-size: 64px; font-weight: 800; color: #111111;
      letter-spacing: -0.03em; line-height: 1.1;
      font-variant-numeric: tabular-nums;
    }
    .m-big span { font-size: 32px; font-weight: 700; color: #176a67; margin-left: 4px; }
    .m-sub {
      font-size: 24px; font-weight: 700; color: #176a67;
      font-variant-numeric: tabular-nums; margin-top: 10px;
    }
    .m-note {
      font-size: 19px; font-weight: 500; color: #5c5a53; line-height: 1.45;
      border-top: 1px solid #ece9e1; padding-top: 16px; word-break: keep-all;
    }

    /* Live Architecture Strip */
    .arch-box {
      position: absolute; left: 108px; top: 632px; width: 1704px; height: 344px;
      background: #ffffff; border: 1.5px solid #d7d4ca; border-radius: 16px;
      padding: 32px 36px; box-shadow: 0 10px 28px rgba(17, 17, 17, 0.05);
      opacity: 0;
    }
    .arch-top {
      display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;
    }
    .arch-title { font-size: 26px; font-weight: 700; color: #111111; letter-spacing: -0.02em; }
    .arch-pass {
      background: #176a67; color: #ffffff; font-size: 19px; font-weight: 700;
      padding: 8px 20px; border-radius: 999px; opacity: 0;
    }
    .arch-flow {
      display: flex; align-items: center; justify-content: space-between; gap: 14px;
    }
    .arch-node {
      flex: 1; background: #faf9f5; border: 1.5px solid #dcd9cf;
      border-radius: 14px; padding: 22px 20px; height: 158px;
      display: flex; flex-direction: column; justify-content: center;
      opacity: 0;
    }
    .arch-node-k { font-size: 16px; font-weight: 700; color: #176a67; margin-bottom: 8px; }
    .arch-node-t { font-size: 22px; font-weight: 700; color: #111111; line-height: 1.3; margin-bottom: 6px; }
    .arch-node-d { font-size: 17px; font-weight: 500; color: #5b5952; }
    .arch-arrow { font-size: 28px; font-weight: 700; color: #176a67; flex-shrink: 0; opacity: 0; }
    .arch-foot {
      margin-top: 22px; font-size: 20px; font-weight: 600; color: #47453f;
      text-align: right;
    }
  </style>

  <div id="root" data-composition-id="p09-metrics" data-width="1920" data-height="1080" data-duration="18">
    <div class="head">
      <div>
        <div class="kicker">08 성과와 라이브 아키텍처</div>
        <div class="title">숫자와 실제 배포 검증으로 확인한 변화</div>
      </div>
      <div class="period-pill">2026.11.25 – 11.30 · 서로 다른 6일 커밋</div>
    </div>

    <div class="cards-grid">
      <div id="mc1" class="m-card">
        <div class="m-label">개발 기간 · 커밋</div>
        <div>
          <div class="m-big"><span id="num-commits" style="font-size:64px;color:#111111;margin:0;">0</span><span>커밋</span></div>
          <div class="m-sub">서로 다른 <span id="num-days">0</span>일 연속 기록</div>
        </div>
        <div class="m-note">과제 통과 기준(5일 이상) 충족 · 이력 보존</div>
      </div>

      <div id="mc2" class="m-card">
        <div class="m-label">체크리스트 수정 기록</div>
        <div>
          <div class="m-big">앱 <span id="num-app" style="font-size:64px;color:#111111;margin:0;">0</span><span>건</span></div>
          <div class="m-sub">영상 수정 <span id="num-vid">0</span>건 누적</div>
        </div>
        <div class="m-note">CHECKLIST.md(디자인 31건) + video/CHECKLIST.md</div>
      </div>

      <div id="mc3" class="m-card">
        <div class="m-label">시나리오 · 분기 경로</div>
        <div>
          <div class="m-big"><span id="num-paths" style="font-size:64px;color:#111111;margin:0;">0</span><span>경로</span></div>
          <div class="m-sub">36 → <span id="num-scenes">36</span>장면 · 94선택지</div>
        </div>
        <div class="m-note">validate.cjs 전수 통과 · 8명 분기 재설계</div>
      </div>

      <div id="mc4" class="m-card">
        <div class="m-label">실사 이미지 · 경량화</div>
        <div>
          <div class="m-big">-<span id="num-opt" style="font-size:64px;color:#111111;margin:0;">0.0</span><span>%</span></div>
          <div class="m-sub">35mm 실사 <span id="num-art">0</span>장 동기화</div>
        </div>
        <div class="m-note">WebP 59장 4.78MB → 2.65MB · 순차 큐 로딩</div>
      </div>
    </div>

    <div id="arch-box" class="arch-box" data-hold>
      <div class="arch-top">
        <div class="arch-title">실제 배포 운영 아키텍처 (onischool.net/anotherday/)</div>
        <div id="arch-pass" class="arch-pass">✓ 라이브 AI · DB 작동 검증 PASS</div>
      </div>
      <div class="arch-flow">
        <div id="an1" class="arch-node">
          <div class="arch-node-k">FRONTEND</div>
          <div class="arch-node-t">Vanilla SPA</div>
          <div class="arch-node-d">모바일·PC 반응형 · WebP 59장</div>
        </div>
        <div id="aa1" class="arch-arrow">→</div>
        <div id="an2" class="arch-node">
          <div class="arch-node-k">HOSTING · API</div>
          <div class="arch-node-t">Cloudflare Pages</div>
          <div class="arch-node-d">정적 호스팅 · /api/chat · /api/gallery</div>
        </div>
        <div id="aa2" class="arch-arrow">→</div>
        <div id="an3" class="arch-node">
          <div class="arch-node-k">RELAY · DB</div>
          <div class="arch-node-t">Worker + SQLite</div>
          <div class="arch-node-d">enam 중계 · Durable Object 하트 DB</div>
        </div>
        <div id="aa3" class="arch-arrow">→</div>
        <div id="an4" class="arch-node">
          <div class="arch-node-k">GENERATIVE AI</div>
          <div class="arch-node-t">Gemini API</div>
          <div class="arch-node-d">장면 대화 · 조사 도우미 · 피드백</div>
        </div>
      </div>
      <div class="arch-foot">원본 5f5f7b9에서 최종 배포판까지, 모든 개선은 실제 사이트에서 확인했습니다</div>
    </div>
  </div>

  <script>
    const elCommits = document.getElementById('num-commits');
    const elDays = document.getElementById('num-days');
    const elApp = document.getElementById('num-app');
    const elVid = document.getElementById('num-vid');
    const elPaths = document.getElementById('num-paths');
    const elScenes = document.getElementById('num-scenes');
    const elOpt = document.getElementById('num-opt');
    const elArt = document.getElementById('num-art');

    function easeOut(t, start, dur) {
      const p = Math.min(1, Math.max(0, (t - start) / dur));
      return 1 - Math.pow(1 - p, 3);
    }

    function renderNumbers() {
      const t = tl.time();
      const k1 = easeOut(t, 0.5, 1.7);
      const k2 = easeOut(t, 2.3, 1.8);
      const k3 = easeOut(t, 4.2, 1.5);
      const k4 = easeOut(t, 5.8, 1.5);
      elCommits.textContent = Math.round(109 * k1);
      elDays.textContent = Math.round(6 * k1);
      elApp.textContent = Math.round(38 * k2);
      elVid.textContent = Math.round(48 * k2);
      elPaths.textContent = Math.round(96 * k3);
      elScenes.textContent = Math.round(36 + 11 * k3);
      elOpt.textContent = (44.6 * k4).toFixed(1);
      elArt.textContent = Math.round(47 * k4);
    }

    const tl = gsap.timeline({ paused: true, onUpdate: renderNumbers });
    // Synchronized with p09a (0.5..8.55s): 6 days, 109 commits, 38 app, 48 video, 96 paths, -44.6%
    tl.fromTo('#mc1', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.3)
      .fromTo('#mc2', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 2.1)
      .fromTo('#mc3', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 4.0)
      .fromTo('#mc4', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 5.6)
      // Synchronized with p09b (9.8..16.32s): Architecture strip lights up
      .fromTo('#arch-box', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 9.2)
      .fromTo('#an1', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 9.7)
      .to('#aa1', { opacity: 1, duration: 0.2 }, 10.1)
      .fromTo('#an2', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 10.3)
      .to('#aa2', { opacity: 1, duration: 0.2 }, 10.7)
      .fromTo('#an3', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 10.9)
      .to('#an3', { borderColor: '#176a67', duration: 0.3 }, 11.4)
      .to('#aa3', { opacity: 1, duration: 0.2 }, 11.5)
      .fromTo('#an4', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 11.7)
      .to('#an4', { borderColor: '#176a67', duration: 0.3 }, 12.2)
      .fromTo('#arch-pass', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, 13.0)
      .to('#arch-pass', { opacity: 1, duration: 0.1 }, 17.9);
    window.__timelines['p09-metrics'] = tl;
    tl.seek(0);
    renderNumbers();
  </script>
</template>`;
}

/* ============================================================================
 * P10 — Closing (12.0s)
 * ========================================================================== */
function buildP10() {
  return `<template>
  <style>
${FONT_CSS}
    #root {
      position: absolute; inset: 0; background: #111111;
      font-family: "Pretendard", sans-serif; color: #ffffff; overflow: hidden;
    }
    .wrap {
      position: absolute; left: 140px; top: 270px; width: 1640px;
    }
    .line {
      width: 64px; height: 5px; border-radius: 3px; background: #2ca39f;
      margin-bottom: 30px; transform-origin: left center; opacity: 0;
    }
    .msg {
      font-size: 60px; font-weight: 700; line-height: 1.38;
      letter-spacing: -0.03em; color: #f7f6f2; word-break: keep-all;
      opacity: 0;
    }
    .msg em { font-style: normal; color: #79d2cf; }
    .sub-tools {
      margin-top: 48px; display: flex; gap: 14px; opacity: 0;
    }
    .t-chip {
      padding: 10px 18px; border-radius: 999px; background: #1b1b1a;
      border: 1px solid #353531; font-size: 20px; font-weight: 600; color: #dedbd3;
    }
    .archive {
      position: absolute; left: 140px; bottom: 96px; right: 140px;
      display: flex; justify-content: space-between; align-items: flex-end;
      border-top: 1px solid #2b2b28; padding-top: 26px; opacity: 0;
    }
    .arch-links { font-size: 24px; font-weight: 600; color: #cfccc4; letter-spacing: -0.01em; }
    .arch-voice { font-size: 18px; font-weight: 500; color: #8c8980; }
    .fade-out { position: absolute; inset: 0; background: #000000; opacity: 0; pointer-events: none; }
  </style>

  <div id="root" data-composition-id="p10-closing" data-width="1920" data-height="1080" data-duration="12">
    <div class="wrap">
      <div id="c-line" class="line"></div>
      <div id="c-msg" class="msg">AI에게 한 번 맡기고 끝낸 것이 아니라,<br /><em>대화하고, 수정하고, 검증하며</em> 완성했습니다.</div>
      <div id="c-tools" class="sub-tools">
        <div class="t-chip">Codex</div>
        <div class="t-chip">Claude Code</div>
        <div class="t-chip">Antigravity</div>
        <div class="t-chip">Paseo</div>
        <div class="t-chip">HyperFrames</div>
      </div>
    </div>
    <div id="c-arch" class="archive">
      <div class="arch-links">onischool.net/anotherday  ·  CHECKLIST.md  ·  PROMPTS.md  ·  ARCHITECTURE.md</div>
      <div class="arch-voice">목소리: AI 음성 (Gemini TTS)</div>
    </div>
    <div id="c-fade" class="fade-out"></div>
  </div>

  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo('#c-line', { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.5, ease: 'power2.out' }, 0.2)
      .fromTo('#c-msg', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 0.5)
      .fromTo('#c-tools', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 4.2)
      .fromTo('#c-arch', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 5.6)
      .to('#c-fade', { opacity: 1, duration: 1.1, ease: 'power1.inOut' }, 10.9);
    window.__timelines['p10-closing'] = tl;
    tl.seek(0);
  </script>
</template>`;
}

/* ============================================================================
 * Root index.html
 * ========================================================================== */
function buildIndex() {
  const sceneDivs = SCENES.map(
    (s) =>
      `      <div id="${s.id}" data-composition-id="${s.id}" data-composition-src="compositions/${s.file}" data-start="${s.start}" data-duration="${s.dur}" data-track-index="0" data-track-kind="graphics" data-width="1920" data-height="1080"></div>`
  ).join('\n');

  const voiceFx = JSON.stringify({
    version: 1,
    nodes: [
      { type: 'highpass', id: 'hp1', label: 'Remove rumble', params: { frequency: 80 } },
      { type: 'limiter', id: 'lim1', label: 'True peak guard', params: { limit: -1 } },
    ],
  }).replace(/"/g, '&quot;');

  const audioTags = AUDIO_CLIPS.map((a) => {
    const dur = voiceDur[a.id];
    if (!dur) throw new Error(`Missing voice duration for ${a.id}`);
    return `      <audio id="voice-${a.id}" class="clip" src="assets/voice/${a.id}.wav" data-start="${a.start}" data-duration="${dur}" data-track-index="1" data-track-kind="audio" data-audio-group="voiceover" data-volume="1"></audio>`;
  }).join('\n');

  return `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #111111; }
      #root { position: relative; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <!-- 「다른 곳의 하루」 만든 과정 소개 영상(작업영상) · video/PROCESS-PLAN.md v2 · 170초(2분 50초 · 5,100f @ 30fps) -->
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL_DUR}" data-width="1920" data-height="1080">
      <hf-audio-group id="voiceover" data-volume="1" data-fx-chain="${voiceFx}"></hf-audio-group>
${sceneDivs}
${audioTags}
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`;
}

// Generate all files
fs.mkdirSync(COMP_DIR, { recursive: true });

const filesToWrite = {
  'p01-opening.html': buildP01(),
  'p02-baseline.html': buildP02(),
  'p03-workflow.html': buildP03(),
  'p04-round1-branch.html': buildRoundScene({
    compId: 'p04-round1-branch',
    duration: 20.0,
    stepNum: '03 개선 1/5',
    stepTitle: '고정 3장면 → 선택별 갈래 시나리오',
    stepStat: '36장면 → 47장면 · 96경로',
    winTools: 'Codex · Claude Code',
    progressPct: [0.05, 0.22],
    turn1Prompt: '선택에 따른 다른 장면들이 각각 등장하도록 시나리오를 세분화하자.',
    turn1AgentName: 'Claude Code',
    turn1Pass: '96경로 PASS',
    turn1Lines: ['✓ 아침→낮 2갈래·저녁 4갈래 분기 적용', '✓ validate.cjs 12명·96경로 전수 통과'],
    turn1BeforeImg: 'assets/screens/p04-tuvalu-before.png',
    turn1AfterImg: 'assets/screens/p04-tuvalu-after.png',
    turn1BeforeLabel: 'BEFORE · 고정 낮 장면',
    turn1AfterLabel: 'AFTER · 선택별 갈래 장면',
    turn2Start: 9.2,
    turn2Prompt: '마지막 장면이 대표 발언으로 반복되지 않게 자연스럽게 바꿔줘.',
    turn2AgentName: 'Codex',
    turn2Pass: '8명 갈래 확장',
    turn2Lines: ['✓ 가나·콩고 등 8명 갈래 재설계 반영', '✓ 가족·이웃 중심 저녁 장면으로 개편'],
    turn2Mode: 'wipe',
    turn2BeforeImg: 'assets/screens/p04-congo-before.png',
    turn2AfterImg: 'assets/screens/p04-congo-after.png',
    turn2BeforeLabel: 'BEFORE · 대표 발언 반복',
    turn2AfterLabel: 'AFTER · 가족·이웃 갈등 개편',
    reasonText: '내 선택이 하루를 실제로 바꾼다고 느껴야 다른 길을 상상하고 구조적 제약을 비교할 수 있습니다.',
  }),
  'p05-round2-visual.html': buildRoundScene({
    compId: 'p05-round2-visual',
    duration: 20.0,
    stepNum: '04 개선 2/5',
    stepTitle: '기존 삽화 → 35mm 실사 47장 · 배율 · 경량화',
    stepStat: '실사 47장 · WebP 4.78MB → 2.65MB (-44.6%)',
    winTools: 'Antigravity · Codex',
    progressPct: [0.22, 0.38],
    turn1Prompt: '인물 개성과 시간대 변화를 살린 35mm 다큐 실사 47장으로 전면 재작업하자.',
    turn1AgentName: 'Antigravity',
    turn1Pass: '실사 47장 동기화',
    turn1Lines: ['✓ 대표 초상 12명 + 낮·저녁 상황 35장 교체', '✓ 모바일 16:9 배너·다양성 전면 반영'],
    turn1BeforeImg: 'assets/screens/p05-pakistan-before.png',
    turn1AfterImg: 'assets/screens/p05-pakistan-after.png',
    turn1BeforeLabel: 'BEFORE · 기존 삽화·단일 초상',
    turn1AfterLabel: 'AFTER · 35mm 상황별 실사',
    turn2Start: 9.8,
    turn2Prompt: '첫 화면 사진 앨범 높이를 맞추고, 라마·아시프 배율 통일과 로딩 최적화까지 하자.',
    turn2AgentName: 'Antigravity · Codex',
    turn2Pass: '용량 -44.6%',
    turn2Lines: ['✓ 히어로 앨범 정렬 · 라마·아시프 배율 통일', '✓ WebP 59장 44.6% 경량화·순차 큐 로딩'],
    turn2Mode: 'wipe',
    turn2BeforeImg: 'assets/screens/p05-atlas-before.png',
    turn2AfterImg: 'assets/screens/p05-atlas-after.png',
    turn2BeforeLabel: 'BEFORE · 인물 배율 불균형',
    turn2AfterLabel: 'AFTER · 미디엄 샷 배율 통일',
    reasonText: '인물의 생활환경과 시간대 변화를 생생하게 전달하면서, 학교 와이파이에서도 기다림 없이 열리게 했습니다.',
  }),
  'p06-round3-writing.html': buildRoundScene({
    compId: 'p06-round3-writing',
    duration: 19.0,
    stepNum: '05 개선 3/5',
    stepTitle: '몰입 흐름 & 장르별 글쓰기 · 피드백 수정',
    stepStat: '이름 창 제거 · 형식 선선택 · 성격 체크 6기준',
    winTools: 'Claude Code · Codex',
    progressPct: [0.38, 0.55],
    turn1Prompt: '시작 이름 팝업은 없애고, 돌아보기 20자 이상·글 형식을 먼저 고르게 하자.',
    turn1AgentName: 'Claude Code',
    turn1Pass: '흐름 개편 PASS',
    turn1Lines: ['✓ 시작 즉시 아침 장면 진입 · 20자 카운터', '✓ 조사 맨 앞 형식 선선택 + 6기준 체크'],
    turn1BeforeImg: 'assets/screens/p06-lab-before.png',
    turn1AfterImg: 'assets/screens/p06-lab-after.png',
    turn1BeforeLabel: 'BEFORE · 조사 뒤 형식 선택',
    turn1AfterLabel: 'AFTER · 글 종류 선선택·맞춤 조사',
    turn2Start: 8.8,
    turn2Prompt: '칩을 눌러 채우지 않게 조언으로 바꾸고, 피드백 보며 바로 수정하게 해줘.',
    turn2AgentName: 'Claude Code',
    turn2Pass: '라이브 확인 PASS',
    turn2Lines: ['✓ 누를 수 없는 ‘쓰는 조언’으로 전환', '✓ 피드백 보며 내 글 고치기 창 + 기사 2단'],
    turn2Mode: 'wipe',
    turn2BeforeImg: 'assets/screens/p06-review-edit.png',
    turn2AfterImg: 'assets/screens/p06-article-after.png',
    turn2BeforeLabel: '피드백 보며 바로 수정 창',
    turn2AfterLabel: 'AFTER · 사진·본문 2단 완성 기사',
    turn2BadgeBottom: true,
    reasonText: '몰입을 끊는 단계는 덜어내고, 학생이 자기 말로 근거를 찾아 피드백을 보며 스스로 수정하도록 흐름을 바꿨습니다.',
  }),
  'p07-round4-db-mobile.html': buildRoundScene({
    compId: 'p07-round4-db-mobile',
    duration: 20.5,
    stepNum: '06 개선 4/5',
    stepTitle: '학급 갤러리 하트(SQLite DB) & 모바일 정렬',
    stepStat: 'Durable Object SQLite 1기기 1하트 · 하트 24→16px',
    winTools: 'Claude Code · Cloudflare DO SQLite',
    progressPct: [0.55, 0.72],
    turn1Prompt: '갤러리에 공감 하트 기능을 넣고, 서버 DB에 1기기 1하트로 저장되게 하자.',
    turn1AgentName: 'Claude Code',
    turn1Pass: 'DB 0→1→0 PASS',
    turn1Lines: ['✓ Durable Object SQLite(subs·hearts) 구축', '✓ 실제 배포 API 하트 켜기·끄기 검증 완료'],
    turn1BeforeImg: 'assets/screens/p07-gallery-before.png',
    turn1AfterImg: 'assets/screens/p07-gallery-after.png',
    turn1BeforeLabel: 'BEFORE · 반응 기능 없음',
    turn1AfterLabel: 'AFTER · 16px 공감 하트 + DB 저장',
    turn2Start: 9.0,
    turn2Prompt: '하트가 글보다 튀지 않게 줄이고, 모바일 긴 대화 버튼은 왼쪽 정렬로 고쳐줘.',
    turn2AgentName: 'Claude Code',
    turn2Pass: '모바일 검증 PASS',
    turn2Lines: ['✓ 하트 24px → 16px 절제 (글 중심 유지)', '✓ 모바일 긴 대화 버튼 한 문단 왼쪽 정렬'],
    turn2Mode: 'mobile-pair',
    turn2Head: '모바일 긴 대화 버튼 줄 정렬 비교 (390×844)',
    turn2BeforeImg: 'assets/screens/p07-mobile-before.png',
    turn2AfterImg: 'assets/screens/p07-mobile-after.png',
    turn2BeforeLabel: 'BEFORE · 양끝 벌어짐',
    turn2AfterLabel: 'AFTER · 왼쪽 한 문단 정렬',
    reasonText: '반 친구들의 공감이 서버 DB에 안전하게 남되 글이 주인공이 되게 다듬고, 모바일 줄바꿈까지 챙겼습니다.',
  }),
  'p08-round5-trailer.html': buildP08(),
  'p09-metrics.html': buildP09(),
  'p10-closing.html': buildP10(),
};

for (const [name, content] of Object.entries(filesToWrite)) {
  fs.writeFileSync(path.join(COMP_DIR, name), content, 'utf8');
  console.log('  WROTE compositions/' + name);
}
fs.writeFileSync(path.join(PROCESS_DIR, 'index.html'), buildIndex(), 'utf8');
console.log('  WROTE index.html (total=' + TOTAL_DUR + 's, 10 scenes, 18 voices)');
