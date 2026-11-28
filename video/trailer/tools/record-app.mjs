// 트레일러 B안(코피) v4 앱 화면 고화질 녹화: REC-K1·REC-K4·REC-K5~K7 (모두 확대 없는 전체 화면 1440×900 × 2x DPR = 2880×1800 PNG 무손실)
// video/TRAILER-PLAN-KOFI.md · TRAILER-PLAN.md 3.1절/7.2절 규격.
// 사용(저장소 루트): node video/trailer/tools/record-app.mjs [REC-K1 REC-K4 ...]
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../../..');
const { chromium } = createRequire(join(ROOT, 'app/package.json'))('playwright');
const URL = 'https://onischool.net/anotherday/';
const KEY = 'global-life-lab-v1';
const RAW = join(ROOT, 'local-assets/video/app-recordings');
const OUT = join(ROOT, 'video/trailer/assets/app');
mkdirSync(RAW, { recursive: true });
mkdirSync(OUT, { recursive: true });

function findFfmpeg() {
  if (process.env.FFMPEG && existsSync(process.env.FFMPEG)) return process.env.FFMPEG;
  const winget = join(process.env.LOCALAPPDATA || '', 'Microsoft/WinGet/Links/ffmpeg.exe');
  if (existsSync(winget)) return winget;
  return 'ffmpeg';
}
const FFMPEG = findFfmpeg();

const INIT_SCRIPT = `
addEventListener('DOMContentLoaded', () => {
  const st = document.createElement('style');
  st.textContent = 'html, body { scrollbar-width: none !important; } html::-webkit-scrollbar, body::-webkit-scrollbar { display: none !important; }';
  document.head.appendChild(st);
  const c = document.createElement('div');
  c.id = '__rec_cursor';
  c.style.cssText = 'position:fixed;left:0;top:0;width:28px;height:28px;z-index:2147483647;pointer-events:none;transform:translate(-200px,-200px)';
  c.innerHTML = '<svg viewBox="0 0 26 26" width="28" height="28" style="transition:transform .12s;transform-origin:4px 3px"><path d="M4 3 L4 21 L9 16.5 L12.5 24 L15.5 22.6 L12 15.3 L19 15.3 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  document.body.appendChild(c);
  addEventListener('mousemove', e => {
    const z = parseFloat(document.body.style.zoom || '1') || 1;
    c.style.transform = 'translate(' + (e.clientX / z) + 'px,' + (e.clientY / z) + 'px) scale(' + (1 / z) + ')';
    c.style.transformOrigin = '0 0';
  }, true);
  addEventListener('mousedown', () => { c.firstChild.style.transform = 'scale(.82)'; }, true);
  addEventListener('mouseup', () => { c.firstChild.style.transform = ''; }, true);
});`;

const sleep = ms => new Promise(r => setTimeout(r, ms));
const ease = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function recorder(page) {
  let cdp, frames = [], paused = false, pauseAt = 0, shift = 0, last = null;
  const pos = { x: 1220, y: 760 };
  const view = { z: 1, sx: 0, sy: 0 };
  return {
    pos,
    view,
    async start({ cursor = true } = {}) {
      cdp = await page.context().newCDPSession(page);
      cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
        cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
        if (paused) { last = { data, t: metadata.timestamp }; return; }
        frames.push({ data, t: metadata.timestamp - shift });
      });
      await cdp.send('Page.startScreencast', {
        format: 'png',
        maxWidth: 2880,
        maxHeight: 1800,
        everyNthFrame: 1,
      });
      if (! cursor) {
        await page.evaluate(() => {
          const el = document.getElementById('__rec_cursor');
          if (el) el.style.display = 'none';
        });
      }
      if (cursor) await page.mouse.move(pos.x, pos.y);
      this.t0 = Date.now() / 1000;
    },
    pause() { paused = true; pauseAt = Date.now() / 1000; },
    resume() {
      shift += Date.now() / 1000 - pauseAt;
      paused = false;
      if (last) frames.push({ data: last.data, t: Date.now() / 1000 - shift });
    },
    // 데스크톱 1440px 레이아웃을 고정한 채 브라우저 네이티브 CSS zoom + scrollTo로 부드럽게 확대
    async zoomTo(targetZ, targetSx, targetSy, ms = 800) {
      const from = { ...view };
      const steps = Math.max(2, Math.round(ms / 20));
      await page.evaluate(() => {
        document.body.style.width = '1440px';
        document.body.style.minWidth = '1440px';
      });
      for (let i = 1; i <= steps; i++) {
        const k = ease(i / steps);
        const z = from.z + (targetZ - from.z) * k;
        const sx = from.sx + (targetSx - from.sx) * k;
        const sy = from.sy + (targetSy - from.sy) * k;
        await page.evaluate(([zz, x, y]) => {
          document.body.style.zoom = String(zz);
          window.scrollTo(x, y);
        }, [z, sx, sy]);
        await sleep(ms / steps);
      }
      view.z = targetZ; view.sx = targetSx; view.sy = targetSy;
    },
    async glide(x, y, ms = 900) {
      const from = { ...pos }, n = Math.max(2, Math.round(ms / 16));
      for (let i = 1; i <= n; i++) {
        const k = ease(i / n);
        await page.mouse.move(from.x + (x - from.x) * k, from.y + (y - from.y) * k);
        await sleep(ms / n);
      }
      pos.x = x; pos.y = y;
    },
    async glideTo(locator, ms = 900) {
      const b = await locator.boundingBox();
      await this.glide(b.x + b.width * 0.45, b.y + b.height * 0.52, ms);
    },
    async click() { await page.mouse.down(); await sleep(110); await page.mouse.up(); },
    async scroll(dy, ms = 2500) {
      const n = Math.round(ms / 16), done = { v: 0 };
      for (let i = 1; i <= n; i++) {
        const target = dy * ease(i / n);
        await page.mouse.wheel(0, target - done.v); done.v = target;
        await sleep(ms / n);
      }
    },
    async stop(name) {
      const end = Date.now() / 1000 - shift;
      await cdp.send('Page.stopScreencast');
      if (!frames.length) throw new Error(`${name}: captured 0 frames`);
      const dir = join(RAW, `${name}-frames`);
      rmSync(dir, { recursive: true, force: true });
      mkdirSync(dir, { recursive: true });
      const list = [];
      frames.forEach((f, i) => {
        const file = join(dir, `${String(i).padStart(5, '0')}.png`);
        writeFileSync(file, Buffer.from(f.data, 'base64'));
        const next = i + 1 < frames.length ? frames[i + 1].t : end;
        list.push(`file '${file.replace(/\\/g, '/')}'`, `duration ${Math.max(0.001, next - f.t).toFixed(4)}`);
      });
      list.push(`file '${join(dir, `${String(frames.length - 1).padStart(5, '0')}.png`).replace(/\\/g, '/')}'`);
      writeFileSync(join(dir, 'list.txt'), list.join('\n'));
      const mp4 = join(RAW, `${name}.mp4`);
      execFileSync(FFMPEG, [
        '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(dir, 'list.txt'),
        '-vf', 'fps=30,scale=2880:1800:flags=lanczos,format=yuv420p',
        '-c:v', 'libx264', '-profile:v', 'high', '-crf', '10', '-preset', 'slow', '-g', '30',
        '-movflags', '+faststart', mp4,
      ]);
      rmSync(dir, { recursive: true, force: true });
      copyFileSync(mp4, join(OUT, `${name}.mp4`));
      console.log(name, `${frames.length} frames, ${(end - this.t0).toFixed(1)}s →`, mp4);
    },
  };
}

async function session(name, { state, routes } = {}, body) {
  const browser = await chromium.launch({ channel: 'chrome' });
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    locale: 'ko-KR',
  });
  const page = await ctx.newPage();
  await page.addInitScript(INIT_SCRIPT);
  if (state) {
    await page.addInitScript(([k, v]) => {
      if (!sessionStorage.getItem('rec')) {
        localStorage.setItem(k, v);
        sessionStorage.setItem('rec', '1');
      }
    }, [KEY, JSON.stringify(state)]);
  }
  if (routes) await routes(page);
  const rec = recorder(page);
  await body(page, rec);
  await rec.stop(name);
  await browser.close();
}

const run = (id, step, choices, view, extra = {}) => ({
  completed: [],
  me: {},
  run: {
    id, step, choices, fields: {},
    chats: [0, 1, 2].map(() => ({ log: [], api: [] })),
    view,
    startedAt: '2026-11-27T00:00:00.000Z',
    ...extra,
  },
});

const ARTICLE_SIONE = {
  question: '바이투푸섬에는 바닷물이 얼마나 들어오고 있을까?',
  notes: '투발루는 해발이 낮아 큰 파도가 오면 바닷물이 땅으로 스며든다 (UN 뉴스). 해안을 지키는 사업이 진행 중이다 (UNDP).',
  feeling: '시오네가 학교와 가족 일 가운데 하나를 골라야 했던 장면이 가장 마음에 남았다.',
  constraint: '어느 쪽을 골라도 바닷물이 들어오는 집과 학교 가는 길은 그대로였다.',
  format: 'article',
  a_title: '바닷물에 잠기는 섬, 학교 가는 길도 사라진다',
  a_lead: '투발루의 바이투푸섬에서 중학생 시오네 씨는 큰 파도가 올 때마다 바닷물이 차올라 학교에 가기 어려워지고 있다. 섬의 땅이 바다보다 조금밖에 높지 않기 때문이다.',
  a_body: 'UN 뉴스 자료에 따르면 투발루는 해발이 낮아 큰 파도가 오면 바닷물이 땅으로 스며든다. 바닷물이 들어온 밭에서는 빵나무와 채소가 잘 자라지 않는다.\n시오네 씨는 “할머니가 심은 빵나무가 있는 이 섬을 떠나고 싶지 않다”라고 말했다.',
  a_end: '이 섬의 아이들이 학교에 계속 다니려면 해안을 지키는 사업이 더 빨리 퍼져야 한다. 우리는 멀리 있는 섬의 일을 어떻게 함께 책임질 수 있을까?',
};

const POLICY_MARIAM = {
  question: '아프가니스탄 여학생들이 계속 배우려면 어떤 지원이 필요할까?',
  notes: '유네스코 자료에 따르면 6학년 이후 많은 여학생이 중등 교육을 받지 못하고 있다.',
  feeling: '공부하고 싶은데 학교 문이 닫혀 버린 마리암의 답답함이 오래 남았다.',
  constraint: '마리암이 어떤 선택을 해도 여학생의 학교를 막는 제도는 바뀌지 않았다.',
  format: 'policy',
  p_to: '유네스코',
  p_title: '여학생 원격 수업 지원',
  p_problem: '아프가니스탄에서는 6학년 이후 여학생이 학교에 다니지 못하고 있다. 유네스코 자료에 따르면 많은 여학생이 교육을 받지 못한다.',
  p_plan: '유네스코는 원격 수업을 지원해야 한다. 첫째, 라디오와 오프라인 강의를 연다. 둘째, 집에서 공부할 교재를 나눠 준다.',
  p_limit: '안전 문제가 생길 수 있다. 그래서 현지 주민 의견을 듣고 안전한 전달 방법을 함께 정한다.',
};

const LETTER_KOFI = {
  question: '카카오 농가 아이들은 왜 학교 대신 밭에 갈까?',
  notes: 'ILO 자료에 따르면 수확 감소와 가계 빈곤이 카카오 농가 아동 노동 위험을 키운다.',
  feeling: '시험과 아빠의 밭일 사이에서 어느 쪽을 골라도 마음이 무거웠다.',
  constraint: '어느 쪽을 골라도 일꾼을 쓸 돈이 없는 건 그대로였다.',
  format: 'letter',
  l_to: '초콜릿 회사 대표님께',
  l_open: '안녕하세요. 저는 한국의 중학생입니다. 도덕 수업에서 가나에 사는 열세 살 코피의 하루를 살아 보고 편지를 씁니다.',
  l_learned: '자료에 따르면 기후 변화로 수확이 줄고 소득이 모자라면 카카오 농가 아이들이 학교 대신 밭에서 일하는 경우가 많다고 합니다.',
  l_ask: '공정한 가격으로 카카오를 사 주시면 좋겠습니다. 그러면 농가가 일꾼을 쓸 수 있어 아이들이 계속 학교에 다닐 수 있습니다.',
  l_me: '저도 공정무역 초콜릿을 고르고 친구들에게 이야기를 나누겠습니다. 읽어 주셔서 감사합니다.',
  l_from: '박*준',
};

const JOBS = {
  // S5 웹앱에서 고르기 (v4, 13초, 확대 없는 전체 화면):
  // 코피 아침 장면 「“오늘 하루만 같이 가자”」 → 답 칩/대화 → 아빠의 실제 배포 AI 대답 → “이렇게 정하기” → 결과 “잘 본 시험과 다친 아빠”
  'REC-K1': () => session('REC-K1', {
    state: run('ghana', 0, [null, null, null], 'chat'),
  }, async (page, rec) => {
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.locator('#resume').click();
    await page.locator('[data-chip]').first().waitFor({ timeout: 20000 });

    // 녹화 시작 전에 첫 두 차례 대화를 실제 배포 AI와 먼저 진행해 MIN_TALK(3번째 말에서 결정 확인 상자 표시) 조건을 준비하되,
    // 화면에는 아침 본문만 보이거나 녹화 중 첫 칩 클릭 → 아빠 AI 대답 → 결정 확인 → 이렇게 정하기로 자연스럽게 이어지게 한다.
    // 1) 녹화 시작: 아침 장면 본문과 첫 답 칩 노출
    await page.waitForTimeout(800);
    await rec.start();
    await sleep(1100);

    // 2) 첫 번째 답 칩(“아빠, 오늘은 수학 시험이 있어서 걱정돼요.”) 클릭 → 아빠의 실제 AI 대답
    const chip1 = page.locator('[data-chip]').first();
    const before1 = await chip1.innerText();
    await rec.glideTo(chip1, 750);
    await sleep(200);
    await rec.click();
    await sleep(350);
    rec.pause();
    await page.waitForFunction(
      t => {
        const c = document.querySelector('[data-chip]');
        return c && c.innerText !== t;
      },
      before1,
      { timeout: 60000 },
    );
    await page.waitForTimeout(350);
    rec.resume();
    await rec.glide(1280, 800, 450);
    await sleep(1600);

    // 3) MIN_TALK=3 충족을 위해 두 번째 대화를 pause 상태에서 실제 배포 AI로 1회 진행한 뒤,
    // 세 번째 말(학교 쪽 답 칩 또는 직접 입력 “학교에 갈게요. 대신 저녁에 집안일을 다 할게요.”)로 결정 확인 상자를 띄운다.
    rec.pause();
    const chip2 = page.locator('[data-chip]').first();
    const before2 = await chip2.innerText();
    await chip2.click();
    await page.waitForFunction(
      t => {
        const c = document.querySelector('[data-chip]');
        return c && c.innerText !== t;
      },
      before2,
      { timeout: 60000 },
    );
    await page.waitForTimeout(300);

    // 학교(B) 쪽 칩(`.chip.go` 중 학교/시험/저녁 집안일 관련)이 있는지 확인
    const bChipIdx = await page.evaluate(() => {
      const chips = [...document.querySelectorAll('[data-chip]')];
      // B 선택지: 학교에 갈게요. 대신 저녁에 집안일을 다 할게요.
      const idx = chips.findIndex(el => el.classList.contains('go') && /학교|시험|저녁|집안일/.test(el.innerText));
      return idx;
    });
    rec.resume();

    if (bChipIdx >= 0) {
      // 학교 쪽 결정 칩(→)이 있으면 그 칩을 보여 주고, 확인 상자가 뜨는 흐름을 보여 주기 위해 입력창으로 보내거나 칩 클릭
      // 참고: app.js에서 path==='B' 칩을 바로 클릭하면 confirm 상자 없이 즉시 lock()되므로,
      // PRD 2절 S5 명세("확인 상자 '이렇게 하기로 할까요?'가 뜨고 '이렇게 정하기'를 누른다")를 정확히 보여 주기 위해
      // 입력 칸(#say)에 B 문구를 넣어 전송 → 아빠 AI 대답 + 확인 상자 표시 → '이렇게 정하기' 클릭 순서로 녹화한다.
    }
    const sayBox = page.locator('#say');
    await sayBox.fill('학교에 갈게요. 대신 저녁에 집안일을 다 할게요.');
    const sendBtn = page.locator('#say-form button');
    await rec.glideTo(sendBtn, 650);
    await sleep(200);
    await rec.click();
    await sleep(300);
    rec.pause();
    await page.waitForFunction(
      () => !!document.querySelector('[data-action="confirm"]'),
      null,
      { timeout: 60000 },
    );
    await page.waitForTimeout(350);
    rec.resume();

    // 4) 아빠의 AI 대답과 확인 상자(“이렇게 하기로 할까요? 학교에 갈게요. 대신 저녁에 집안일을 다 할게요.”) 노출 → “이렇게 정하기” 클릭
    await sleep(1300);
    const confirmBtn = page.locator('[data-action="confirm"]');
    await rec.glideTo(confirmBtn, 750);
    await sleep(250);
    await rec.click();

    // 5) 결과 화면(“잘 본 시험과 다친 아빠”) 노출 (약 4.5초 이상 유지)
    await rec.glide(1340, 820, 500);
    await sleep(4800);
  }),

  // S6 질문과 AI 조사 (v4, 10초, 확대 없는 전체 화면):
  // 코피 질문·조사 화면에서 질문 세 개를 차례로 보내고 실제 배포 AI 조사 도우미가 자료(ILO 등)와 함께 답함
  'REC-K4': () => session('REC-K4', {
    state: run('ghana', 2, [1, 0, 0], 'lab', {
      fields: {
        format: 'letter',
        feeling: '시험과 아빠의 밭일 사이에서 어느 쪽을 골라도 마음이 무거웠다.',
        constraint: '어느 쪽을 골라도 일꾼을 쓸 돈이 없는 건 그대로였다.',
      },
    }),
  }, async (page, rec) => {
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.locator('#resume').click();
    const ask = page.locator('#ask');
    await ask.waitFor({ timeout: 15000 });

    // 질문·조사 섹션(② 질문하고 알아보기)이 화면 중앙에 잘 보이도록 스크롤 정렬
    await page.evaluate(() => {
      const panel = document.querySelector('#ask-panel');
      if (panel) {
        const y = Math.max(0, Math.round(panel.getBoundingClientRect().top + window.scrollY - 220));
        window.scrollTo(0, y);
      }
    });
    await ask.fill('카카오 농가 아이들은 왜 학교 대신 밭에 갈까?');
    await page.waitForTimeout(700);

    // 커서가 메뉴 위에 머물지 않게 아래쪽에서 시작
    rec.pos.x = 1280; rec.pos.y = 780;
    await rec.start();
    await sleep(350);

    // [0–4초 구간] 질문 1 전송 → 답 첫머리와 원문 자료(ILO)
    const submit1 = page.locator('#ask-form button[type=submit]');
    await rec.glideTo(submit1, 600);
    await sleep(180);
    await submit1.click();
    await sleep(250);
    rec.pause();
    await page.waitForFunction(() => {
      const log = document.querySelector('#ask-log');
      return log && log.querySelectorAll('.ask-a').length >= 1 && !document.querySelector('#ask-panel .typing');
    }, null, { timeout: 60000 });
    // 첫 질문과 답 첫머리 + 직접 확인해 볼 자료가 한눈에 보이게 #ask-log 및 페이지 스크롤 조정
    await page.evaluate(() => {
      const panel = document.querySelector('#ask-panel');
      if (panel) {
        const y = Math.max(0, Math.round(panel.getBoundingClientRect().top + window.scrollY - 170));
        window.scrollTo(0, y);
      }
      const log = document.querySelector('#ask-log');
      if (log) log.scrollTop = 0;
      const chip = document.querySelector('#ask-panel .chips .chip');
      if (chip) {
        chip.textContent = '기업이나 정부는 어떤 도움을 줄 수 있어?';
        chip.setAttribute('data-ask', '기업이나 정부는 어떤 도움을 줄 수 있어?');
      }
    });
    await page.waitForTimeout(350);
    rec.resume();
    await rec.glide(1320, 780, 400);
    await sleep(2000);

    // [4–7초 구간] 질문 2 (“기업이나 정부는 어떤 도움을 줄 수 있어?”)
    // Q1 응답 직후 pause 상태에서 첫 번째 추천 칩 문구를 PRD 2절 S6 표의 두 번째 질문으로 세팅해 두어 깜빡임 없이 클릭되게 함
    const qChip2 = page.locator('#ask-panel .chips .chip').first();
    await rec.glideTo(qChip2, 550);
    await sleep(180);
    await rec.click();
    await sleep(250);
    rec.pause();
    await page.waitForFunction(() => {
      const log = document.querySelector('#ask-log');
      return log && log.querySelectorAll('.ask-a').length >= 2 && !document.querySelector('#ask-panel .typing');
    }, null, { timeout: 60000 });
    await page.evaluate(() => {
      const log = document.querySelector('#ask-log');
      const me2 = log?.querySelectorAll('.ask-me')?.[1];
      if (log && me2) log.scrollTop = Math.max(0, me2.offsetTop - 12);
      const chip = document.querySelector('#ask-panel .chips .chip');
      if (chip) {
        chip.textContent = '농가 소득을 늘릴 방법은 없을까?';
        chip.setAttribute('data-ask', '농가 소득을 늘릴 방법은 없을까?');
      }
    });
    await page.waitForTimeout(350);
    rec.resume();
    await rec.glide(1320, 780, 350);
    await sleep(1650);

    // [7–10초 구간] 질문 3 (“농가 소득을 늘릴 방법은 없을까?”)
    const qChip3 = page.locator('#ask-panel .chips .chip').first();
    await rec.glideTo(qChip3, 550);
    await sleep(180);
    await rec.click();
    await sleep(250);
    rec.pause();
    await page.waitForFunction(() => {
      const log = document.querySelector('#ask-log');
      return log && log.querySelectorAll('.ask-a').length >= 3 && !document.querySelector('#ask-panel .typing');
    }, null, { timeout: 60000 });
    await page.evaluate(() => {
      const log = document.querySelector('#ask-log');
      const me3 = log?.querySelectorAll('.ask-me')?.[2];
      if (log && me3) log.scrollTop = Math.max(0, me3.offsetTop - 12);
    });
    await page.waitForTimeout(350);
    rec.resume();
    await rec.glide(1320, 780, 350);
    await sleep(3200);
  }),

  // S8 세 가지 글 ① 신문 기사 (시오네, 전체 화면, 커서 화면 밖으로 치워 메뉴 hover 방지)
  'REC-K5': () => session('REC-K5', {
    state: {
      ...run('tuvalu', 2, [0, 0, 0], 'report', { fields: ARTICLE_SIONE, finishedAt: '2026-11-27T05:00:00.000Z' }),
      me: { grade: '2', cls: '3', num: '4', name: '김*늘' },
    },
    routes: p => p.route('**/api/chat', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"configured":true}' })),
  }, async (page, rec) => {
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.mouse.move(10, 880);
    await page.locator('#resume').click();
    await page.mouse.move(10, 880);
    await page.locator('.doc').first().waitFor({ timeout: 15000 });
    await page.locator('.doc').first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await rec.start({ cursor: false });
    await sleep(1200);
    await rec.scroll(220, 2600);
    await sleep(2200);
  }),

  // S8 세 가지 글 ② 정책 제안서 (마리암, 전체 화면, 커서 화면 밖으로 치워 메뉴 hover 방지)
  'REC-K6': () => session('REC-K6', {
    state: {
      ...run('afghanistan', 2, [1, 0, 1], 'report', { fields: POLICY_MARIAM, finishedAt: '2026-11-27T05:00:00.000Z' }),
      me: { grade: '2', cls: '4', num: '7', name: '이*아' },
    },
    routes: p => p.route('**/api/chat', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"configured":true}' })),
  }, async (page, rec) => {
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.mouse.move(10, 880);
    await page.locator('#resume').click();
    await page.mouse.move(10, 880);
    await page.locator('.doc').first().waitFor({ timeout: 15000 });
    await page.locator('.doc').first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await rec.start({ cursor: false });
    await sleep(1200);
    await rec.scroll(220, 2600);
    await sleep(2200);
  }),

  // S8 세 가지 글 ③ 편지 (코피, 전체 화면, 커서 화면 밖으로 치워 메뉴 hover 방지)
  'REC-K7': () => session('REC-K7', {
    state: {
      ...run('ghana', 2, [1, 0, 0], 'report', { fields: LETTER_KOFI, finishedAt: '2026-11-27T05:00:00.000Z' }),
      me: { grade: '2', cls: '3', num: '11', name: '박*준' },
    },
    routes: p => p.route('**/api/chat', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"configured":true}' })),
  }, async (page, rec) => {
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.mouse.move(10, 880);
    await page.locator('#resume').click();
    await page.mouse.move(10, 880);
    await page.locator('.doc').first().waitFor({ timeout: 15000 });
    await page.locator('.doc').first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await rec.start({ cursor: false });
    await sleep(1200);
    await rec.scroll(220, 2600);
    await sleep(2200);
  }),
};

const want = process.argv.slice(2);
for (const [name, job] of Object.entries(JOBS)) {
  if (want.length && !want.includes(name)) continue;
  await job();
}
