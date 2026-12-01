import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROCESS_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(PROCESS_DIR, '..', '..');

const COPY_FILES = [
  // Font
  ['video/trailer/assets/fonts/PretendardVariable.woff2', 'assets/fonts/PretendardVariable.woff2'],

  // Actual work captures (REC cut-ins)
  ['local-assets/conversations/2026-11-25-kickoff/10-assignment.png', 'assets/conv/10-assignment.png'],
  ['local-assets/conversations/2026-11-25-kickoff/12-recording-rules.png', 'assets/conv/12-recording-rules.png'],
  ['screenshots/conversations/2026-11-26-min-length/01-request-deploy.png', 'assets/conv/01-request-deploy.png'],
  ['screenshots/conversations/2026-11-28-trailer-kofi-conti-v4/paseo-conti-v4-review.png', 'assets/conv/paseo-conti-v4-review.png'],

  // P02 Baseline
  ['screenshots/2026-11-25-import-original/baseline-desktop-noon-after-a.png', 'assets/screens/p02-baseline-a.png'],
  ['screenshots/2026-11-25-import-original/baseline-desktop-noon-after-b.png', 'assets/screens/p02-baseline-b.png'],

  // P04 Round 1 (Branching scenarios)
  ['screenshots/2026-11-26-deploy-branches-and-scenes/before-desktop-tuvalu-noon-b.png', 'assets/screens/p04-tuvalu-before.png'],
  ['screenshots/2026-11-26-deploy-branches-and-scenes/after-desktop-tuvalu-noon-b.png', 'assets/screens/p04-tuvalu-after.png'],
  ['screenshots/2026-11-26-deploy-branches-and-scenes/before-desktop-congo-evening.png', 'assets/screens/p04-congo-before.png'],
  ['screenshots/2026-11-26-deploy-branches-and-scenes/after-desktop-congo-evening.png', 'assets/screens/p04-congo-after.png'],

  // P05 Round 2 (Photoreal 47 + Album + Framing balance + 44.6% opt)
  ['screenshots/2026-11-26-deploy-branches-and-scenes/before-desktop-pakistan-noon.png', 'assets/screens/p05-pakistan-before.png'],
  ['screenshots/2026-11-26-deploy-branches-and-scenes/after-desktop-pakistan-noon.png', 'assets/screens/p05-pakistan-after.png'],
  ['screenshots/2026-11-28-portrait-framing-balance/before-desktop-atlas.png', 'assets/screens/p05-atlas-before.png'],
  ['screenshots/2026-11-28-portrait-framing-balance/after-desktop-atlas.png', 'assets/screens/p05-atlas-after.png'],
  ['screenshots/2026-11-25-photoreal-characters/before-desktop.png', 'assets/screens/p05-home-before.png'],
  ['screenshots/2026-11-26-deploy-character-diversity/phase-3-desktop-aligned.png', 'assets/screens/p05-home-after.png'],

  // P06 Round 3 (Writing flow + Feedback edit + Article layout)
  ['screenshots/2026-11-26-deploy-genre-writing/before-desktop-lab.png', 'assets/screens/p06-lab-before.png'],
  ['screenshots/2026-11-26-deploy-genre-writing/after-desktop-lab.png', 'assets/screens/p06-lab-after.png'],
  ['screenshots/2026-11-26-deploy-writing-coach/after-desktop-review-edit.png', 'assets/screens/p06-review-edit.png'],
  ['screenshots/2026-11-26-deploy-doc-layout/after-desktop-article.png', 'assets/screens/p06-article-after.png'],

  // P07 Round 4 (Gallery SQLite DB hearts + Mobile chip alignment)
  ['screenshots/2026-11-26-deploy-gallery-hearts/before-desktop.png', 'assets/screens/p07-gallery-before.png'],
  ['screenshots/2026-11-26-deploy-heart-size/after-desktop.png', 'assets/screens/p07-gallery-after.png'],
  ['screenshots/2026-11-26-deploy-chip-align/before-mobile-long.png', 'assets/screens/p07-mobile-before.png'],
  ['screenshots/2026-11-26-deploy-chip-align/after-mobile-long.png', 'assets/screens/p07-mobile-after.png'],
];

const VIDEO_TRIMS = [
  {
    src: 'local-assets/video/trailer-v1.mp4',
    dst: 'assets/clips/trailer-v1-cut.mp4',
    ss: '10',
    t: '5',
    vf: 'scale=1280:720:flags=lanczos,fps=30',
  },
  {
    src: 'local-assets/video/clips/07-ghana-silent.mp4',
    dst: 'assets/clips/kofi-clip.mp4',
    ss: '0',
    t: '6',
    vf: 'crop=720:960:0:120,scale=540:720:flags=lanczos,fps=30',
  },
  {
    src: 'local-assets/video/clips/04-tuvalu.mp4',
    dst: 'assets/clips/sione-clip.mp4',
    ss: '2.5',
    t: '5.5',
    vf: 'crop=720:960:0:120,scale=540:720:flags=lanczos,fps=30',
  },
  {
    src: 'local-assets/video/trailer-v2.mp4',
    dst: 'assets/clips/trailer-v2-cut.mp4',
    ss: '24',
    t: '5',
    vf: 'scale=1280:720:flags=lanczos,fps=30',
  },
  {
    src: 'local-assets/video/trailer-v4-kofi.mp4',
    dst: 'assets/clips/trailer-v4-cut.mp4',
    ss: '21',
    t: '9',
    vf: 'scale=1280:720:flags=lanczos,fps=30',
  },
];

function ensureDir(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

console.log('=== 1. Copying static assets ===');
for (const [relSrc, relDst] of COPY_FILES) {
  const src = path.join(REPO_ROOT, relSrc);
  const dst = path.join(PROCESS_DIR, relDst);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source file: ${src}`);
  }
  ensureDir(dst);
  fs.copyFileSync(src, dst);
  console.log(`  OK  ${relDst}`);
}

console.log('=== 2. Preparing comparison video clips (30fps, muted, CRF 12) ===');
for (const item of VIDEO_TRIMS) {
  const src = path.join(REPO_ROOT, item.src);
  const dst = path.join(PROCESS_DIR, item.dst);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source video: ${src}`);
  }
  ensureDir(dst);
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-ss', item.ss,
      '-i', src,
      '-t', item.t,
      '-vf', item.vf,
      '-an',
      '-c:v', 'libx264',
      '-profile:v', 'high',
      '-pix_fmt', 'yuv420p',
      '-crf', '12',
      '-movflags', '+faststart',
      dst,
    ],
    { stdio: 'pipe' }
  );
  const sizeKB = Math.round(fs.statSync(dst).size / 1024);
  console.log(`  OK  ${item.dst} (${sizeKB} KB)`);
}

console.log('All process video assets prepared successfully.');
