// 트레일러 B안(코피) 콘티 v4 (69.5초 · 2,085f @ 30fps) 장면 파일 9개를 콘티 데이터로 만든다.
// 콘티: video/TRAILER-PLAN-KOFI.md · 공통 규격: video/TRAILER-PLAN.md
// opening.html(S1)은 직접 작성한 파일이라 여기서 덮어쓰지 않는다.
// 실행: node video/trailer/tools/build-scenes.mjs
import { writeFileSync, rmSync, existsSync } from "node:fs";
import { join } from "node:path";

const DIR = join(import.meta.dirname, "..", "compositions");
const r = (n) => Math.round(n * 1000) / 1000;
const FONT = `@font-face { font-family: "Pretendard"; src: url("assets/fonts/PretendardVariable.woff2") format("woff2"); font-weight: 100 900; }`;
const IN = (sel, t) => `tl.fromTo("${sel}", { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out" }, ${r(t)});`;
const OUT = (sel, t) => `tl.to("${sel}", { opacity: 0, duration: 0.2, ease: "power2.in" }, ${r(t)});`;

function file(id, dur, style, body, tweens, { bg = "#f4f3ef" } = {}) {
  return `<template>
  <style>
    ${FONT}
    #root { position: absolute; inset: 0; background: ${bg}; font-family: "Pretendard", sans-serif; overflow: hidden; }
${style}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080" data-duration="${dur}">
${body}
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    ${tweens.join("\n    ")}
    window.__timelines["${id}"] = tl;
  </script>
</template>
`;
}

// 12명 데이터 (TRAILER-PLAN.md 4.2절)
const CAST = [
  { id: "tuvalu", name: "시오네", country: "투발루", title: "바다가 가까워진 우리 집", color: "#1f7f7c" },
  { id: "pakistan", name: "아시프", country: "파키스탄", title: "쉴 수 없는 더운 하루", color: "#2d6b63" },
  { id: "bangladesh", name: "루파", country: "방글라데시", title: "물은 있지만 마실 수 없다", color: "#3e6399" },
  { id: "somalia", name: "호단", country: "소말리아", title: "비를 기다리는 가족", color: "#b06d12" },
  { id: "gaza", name: "라마", country: "팔레스타인", title: "급수 소식을 기다리는 하루", color: "#3f74a8" },
  { id: "haiti", name: "나데주", country: "아이티", title: "집을 떠난 뒤의 식탁", color: "#a86a14" },
  { id: "ghana", name: "코피", country: "가나", title: "카카오 밭과 교실 사이", color: "#86552a" },
  { id: "sudan", name: "암나", country: "수단 → 차드", title: "국경을 넘은 뒤에도", color: "#76589f" },
  { id: "rohingya", name: "누르", country: "미얀마 → 방글라데시", title: "학교의 문이 닫힌 아침", color: "#71519c" },
  { id: "afghanistan", name: "마리암", country: "아프가니스탄", title: "배우고 싶은 다음 학년", color: "#a3303d" },
  { id: "congo", name: "그라스", country: "콩고민주공화국", title: "배터리 뒤에 있는 우리 집", color: "#ad2843" },
  { id: "qatar", name: "람", country: "카타르", title: "일한 만큼 받을 수 있을까", color: "#66750f" },
];

// 앱 히어로 앨범 첫 순서(app/design/hero-album.md): 루파·코피·시오네·라마·…
const HERO_IDS = ["bangladesh", "ghana", "tuvalu", "gaza", "sudan", "congo", "afghanistan", "pakistan", "somalia", "haiti", "rohingya", "qatar"];
const HERO = HERO_IDS.map((id) => CAST.find((c) => c.id === id));

const HERO_CSS = `    .hero-window { position: absolute; left: 0; top: 84px; width: 1920px; height: 440px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent); }
    .hero-track { display: flex; gap: 16px; padding-left: 60px; width: max-content; height: 440px; }
    .hero-photo { position: relative; flex: none; width: 330px; height: 440px; overflow: hidden; background: #e6e4de; }
    .hero-photo img { width: 330px; height: 440px; object-fit: cover; object-position: 50% 15%; display: block; }
    .hero-cap { position: absolute; left: 0; right: 0; bottom: 0; padding: 44px 16px 14px; background: linear-gradient(transparent, rgba(0, 0, 0, 0.65)); color: #ffffff; display: flex; flex-direction: column; gap: 2px; }
    .hero-cap strong { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.25; }
    .hero-cap span { font-size: 16px; font-weight: 400; color: rgba(255, 255, 255, 0.88); }`;

// ── S2. 12명 사진 줄 (4.0–9.5초, 5.5초) ──
// S10 타이틀과 같은 히어로 크기 사진 줄(330×440)이 페이드인하며 흐르고, 아래 타이틀 자리에 소개 문장이 뜬다.
{
  const dur = 5.5;
  const CSS = `${HERO_CSS}
    .copy-box { position: absolute; left: 110px; top: 640px; width: 1700px; text-align: center; }
    .copy { font-size: 52px; font-weight: 600; color: #111111; letter-spacing: -0.03em; line-height: 1.3; word-break: keep-all; }`;
  const photos = HERO.map((c) => `        <figure class="hero-photo">
          <img src="assets/cast/${c.id}.jpg" alt="${c.name}" />
          <figcaption class="hero-cap"><strong>${c.name}</strong><span>${c.country}</span></figcaption>
        </figure>`).join("\n");
  const body = `    <div id="cast-hero" class="clip hero-window" data-hold data-start="0" data-duration="${dur}" data-track-index="0">
      <div id="cast-track" class="hero-track" data-layout-allow-overflow>
${photos}
      </div>
    </div>
    <div id="cast-box" class="clip copy-box" data-hold data-start="0" data-duration="${dur}" data-track-index="1">
      <p id="cast-cap" class="copy">우리는 오늘 누군가의 하루를 대신 살아 봅니다.</p>
    </div>`;
  const tw = [
    `tl.fromTo("#cast-hero", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, 0);`,
    `tl.fromTo("#cast-track", { x: 0 }, { x: -140, duration: ${dur}, ease: "none" }, 0);`,
    IN("#cast-cap", 0.5),
  ];
  writeFileSync(join(DIR, "cast.html"), file("cast", dur, CSS, body, tw));
}

// ── 인물 컷 공통 (S3 코피, S9 시오네) ──
const PERSON_CSS = `    .stage { position: absolute; inset: 0; background: #f4f3ef; }
    .panel { position: absolute; left: 1110px; top: 0; width: 810px; height: 1080px; overflow: hidden; }
    .kb { position: absolute; left: 0; top: 0; width: 810px; height: 1080px; transform-origin: 50% 40%; }
    .media { position: absolute; left: 0; top: 0; width: 810px; height: 1080px; object-fit: cover; }
    .text { position: absolute; left: 110px; top: 0; width: 900px; height: 1080px; display: flex; flex-direction: column; justify-content: center; }
    .place { font-size: 32px; font-weight: 500; color: #5c5c5c; letter-spacing: -0.01em; line-height: 1.3; }
    .line { font-size: 50px; font-weight: 600; color: #111111; letter-spacing: -0.03em; line-height: 1.36; margin-top: 28px; word-break: keep-all; max-width: 840px; }
    .close-line { font-size: 60px; font-weight: 600; color: #111111; letter-spacing: -0.03em; line-height: 1.34; word-break: keep-all; max-width: 860px; }
    .close-l1 { margin-top: 28px; }
    .close-l2 { margin-top: 8px; }
    .band { display: block; width: 72px; height: 5px; margin-top: 34px; transform-origin: 0 50%; }`;

// ── S3. 코피 (9.5–14.8초, 앞 0.6초 S2와 크로스페이드 + 뒤 0.6초 S4와 크로스페이드 → data-start="8.9" data-duration="5.9") ──
{
  const dur = 5.9;
  const body = `    <div id="kofi-stage" class="stage">
      <div id="kofi-panel" class="panel">
        <div id="kofi-kb" class="kb" data-layout-allow-overflow>
          <video id="kofi-media" class="clip media" data-start="0" data-duration="${dur}" data-track-index="0" src="assets/clips/07-ghana.mp4" muted playsinline></video>
        </div>
      </div>
      <div id="kofi-text" class="clip text" data-start="0" data-duration="${dur}" data-track-index="1">
        <p id="kofi-place" class="place">가나 카카오 마을</p>
        <p id="kofi-line" class="line">열세 살 코피는 밭일과 학업 사이에서 하루를 고민합니다.</p>
        <i id="kofi-band" class="band" style="background:#86552a"></i>
      </div>
    </div>`;
  const tw = [
    `tl.fromTo("#kofi-stage", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.inOut" }, 0);`,
    `tl.fromTo("#kofi-kb", { scale: 1 }, { scale: 1.02, duration: ${dur}, ease: "none" }, 0);`,
    IN("#kofi-place", 0.4),
    IN("#kofi-line", 0.5),
    `tl.fromTo("#kofi-band", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, 0.55);`,
    // 나갈 때 글만 먼저 사라지지 않고 글과 영상(stage 전체)이 함께 0.6초 동안 S4로 크로스페이드
    `tl.to("#kofi-stage", { opacity: 0, duration: 0.6, ease: "power2.inOut" }, 5.3);`,
  ];
  writeFileSync(join(DIR, "kofi.html"), file("kofi", dur, PERSON_CSS, body, tw, { bg: "transparent" }));
}

// ── S4. 상황·질문·선택지 (14.8–19.3초, 4.5초 + 앞 0.6초 S3 아래 깔림 = 5.1초, data-start="14.2") ──
{
  const dur = 5.1;
  // S3 크로스페이드(14.2~14.8s)가 시작될 때 첫 상황 문장이 이미 함께 떠올라 빈 화면 없이 자연스럽게 디졸브되게 함
  const FADE = (sel, t) => `tl.fromTo("${sel}", { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power2.out" }, ${r(t)});`;
  const CSS = `    .wrap { position: absolute; left: 110px; top: 0; width: 1700px; height: 1080px; display: flex; flex-direction: column; justify-content: center; }
    .sit { font-size: 46px; font-weight: 600; color: #111111; letter-spacing: -0.03em; line-height: 1.36; word-break: keep-all; max-width: 1560px; }
    .q { font-size: 50px; font-weight: 700; color: #111111; letter-spacing: -0.03em; line-height: 1.34; margin-top: 30px; word-break: keep-all; }
    .opts { margin-top: 38px; display: flex; flex-direction: column; gap: 20px; max-width: 1520px; }
    .opt { display: flex; align-items: center; gap: 24px; padding: 24px 30px; background: #ffffff; border: 1px solid #dcdad3; border-radius: 14px; }
    .badge { flex: 0 0 52px; height: 52px; border-radius: 10px; background: #86552a; color: #ffffff; font-size: 28px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
    .opt-text { font-size: 38px; font-weight: 500; color: #111111; letter-spacing: -0.025em; line-height: 1.35; word-break: keep-all; }
    .band { display: block; width: 72px; height: 5px; margin-top: 34px; background: #86552a; transform-origin: 0 50%; }`;
  const body = `    <div id="sit-wrap" class="clip wrap" data-hold data-start="0" data-duration="${dur}" data-track-index="0">
      <p id="sit-line" class="sit">오늘은 수학 시험이 있는 날, 하지만 아빠가 밭일을 도와달라고 부탁합니다.</p>
      <p id="sit-q" class="q">당신이라면 어떤 선택을 하시겠습니까?</p>
      <div class="opts">
        <div id="sit-a" class="opt"><span class="badge">A</span><p class="opt-text">아빠를 따라 밭에 간다</p></div>
        <div id="sit-b" class="opt"><span class="badge">B</span><p class="opt-text">“학교에 갈게요. 대신 저녁에 집안일을 다 할게요.”</p></div>
      </div>
      <i id="sit-band" class="band"></i>
    </div>`;
  const tw = [
    FADE("#sit-line", 0.25),
    FADE("#sit-q", 1.6),
    FADE("#sit-a", 2.0),
    FADE("#sit-b", 2.3),
    `tl.fromTo("#sit-band", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "expo.out" }, 2.35);`,
    `tl.to(["#sit-line", "#sit-q", "#sit-a", "#sit-b", "#sit-band"], { opacity: 0, duration: 0.2, ease: "power2.in" }, ${r(dur - 0.22)});`,
  ];
  writeFileSync(join(DIR, "situation.html"), file("situation", dur, CSS, body, tw));
}

// ── 앱 장면 공통 (S5 웹앱에서 고르기, S6 질문과 AI 조사, S8 세 가지 글): 위 문장 + 아래 1392×870 전체 화면 앱 틀 (scale: 1) ──
const APP_CSS = `    .frame { position: absolute; left: 264px; top: 170px; width: 1392px; height: 870px; overflow: hidden; background: #ffffff; outline: 1px solid #dcdad3; box-shadow: 0 12px 32px rgba(17, 17, 17, 0.08); }
    .layer { position: absolute; inset: 0; }
    .rec { position: absolute; left: 0; top: 0; width: 1392px; height: 870px; object-fit: cover; }
    .cap { position: absolute; left: 264px; top: 82px; width: 1392px; font-size: 44px; font-weight: 600; color: #111111; letter-spacing: -0.03em; line-height: 1.2; white-space: nowrap; }`;

const APPS = [
  // S5. 웹앱에서 고르기 (19.3–32.3초, 13.0초, 확대 없는 전체 화면)
  // REC-K1 1.6s부터 13초 재생 → 앞 9초(1.6~10.6s) 동안 답 칩·아빠 AI 대답·“이렇게 정하기” 클릭, 뒤 4초(10.6~14.6s) 동안 결과 화면
  {
    id: "app-choice",
    dur: 13.0,
    frameIn: 0.3,
    recs: [{ src: "REC-K1", mediaStart: 1.6, start: 0, dur: 13.0 }],
    caps: [
      { text: "당신의 선택이 코피의 하루를 어떻게 바꿀까요?", in: 0.3, out: 12.75 },
    ],
  },
  // S6. 질문과 AI 조사 (32.3–42.3초, 10.0초, 확대 없는 전체 화면, 질문 세 개)
  // REC-K4 2.0s부터 10초 재생 → 0~4s(2~6s) 질문1+ILO 자료, 4~7s(6~9s) 질문2+답, 7~10s(9~12s) 질문3+답
  {
    id: "app-ask",
    dur: 10.0,
    frameIn: 0.3,
    recs: [{ src: "REC-K4", mediaStart: 2.0, start: 0, dur: 10.0 }],
    caps: [
      { text: "궁금한 것을 물으면, AI가 자료를 찾아 답합니다.", in: 0.3, out: 9.75 },
    ],
  },
  // S8. 세 가지 글 (48.3–58.5초, 10.2초 = 각 3.4초, 확대 없는 전체 화면)
  {
    id: "app-docs",
    dur: 10.2,
    frameIn: 0.3,
    recs: [
      { src: "REC-K5", mediaStart: 0.4, start: 0, dur: 3.7 },
      { src: "REC-K6", mediaStart: 0.4, start: 3.4, dur: 3.7 },
      { src: "REC-K7", mediaStart: 0.4, start: 6.8, dur: 3.4 },
    ],
    caps: [
      { text: "신문 기사로 알리고,", in: 0.3, out: 3.2 },
      { text: "정책 제안서로 바꿀 길을 내고,", in: 3.6, out: 6.6 },
      { text: "편지로 마음을 전합니다.", in: 7.0, out: 9.95 },
    ],
  },
];

for (const a of APPS) {
  const body = [], tw = [];
  body.push(`    <div id="${a.id}-frame" class="frame">`);
  a.recs.forEach((rc, i) => {
    body.push(`      <div id="${a.id}-w${i}" class="layer" style="z-index:${i + 1}">
        <video id="${a.id}-rec${i}" class="clip rec" data-start="${rc.start}" data-duration="${rc.dur}" data-media-start="${rc.mediaStart}" data-track-index="0" src="assets/app/${rc.src}.mp4" muted playsinline></video>
      </div>`);
    if (i > 0) tw.push(`tl.fromTo("#${a.id}-w${i}", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.inOut" }, ${rc.start});`);
  });
  body.push(`    </div>`);
  a.caps.forEach((c, i) => {
    body.push(`    <p id="${a.id}-cap${i}" class="clip cap" data-start="0" data-duration="${a.dur}" data-track-index="1">${c.text}</p>`);
    tw.push(IN(`#${a.id}-cap${i}`, c.in));
    tw.push(OUT(`#${a.id}-cap${i}`, c.out));
  });
  if (a.frameIn) {
    tw.unshift(`tl.fromTo("#${a.id}-frame", { opacity: 0 }, { opacity: 1, duration: ${a.frameIn}, ease: "power2.inOut" }, 0);`);
  }
  writeFileSync(join(DIR, `${a.id}.html`), file(a.id, a.dur, APP_CSS, body.join("\n"), tw));
}

// ── S7. 다른 학생들 (42.3–48.3초, 6.0초) ──
{
  const dur = 6.0;
  const OTHERS = [
    { id: "rama", label: "라마 · 팔레스타인 · 14살", color: "#3f74a8", clip: "05-gaza-noon" },
    { id: "amna", label: "암나 · 수단 → 차드 · 14살", color: "#76589f", clip: "10-sudan-evening" },
    { id: "grace", label: "그라스 · 콩고민주공화국 · 14살", color: "#ad2843", clip: "12-congo-evening" },
  ];
  const CSS = `    .cap { position: absolute; left: 110px; top: 82px; width: 1700px; font-size: 44px; font-weight: 600; color: #111111; letter-spacing: -0.03em; line-height: 1.25; }
    .row { position: absolute; left: 200px; top: 196px; width: 1520px; display: flex; gap: 40px; }
    .col { width: 480px; }
    .box { position: relative; width: 480px; height: 640px; overflow: hidden; background: #e6e4de; }
    .kb { position: absolute; inset: 0; transform-origin: 50% 40%; }
    .vid { position: absolute; inset: 0; width: 480px; height: 640px; object-fit: cover; }
    .bar { height: 5px; width: 100%; }
    .who { margin-top: 18px; font-size: 28px; font-weight: 600; color: #111111; letter-spacing: -0.02em; line-height: 1.3; }`;
  const cols = OTHERS.map((o) => `      <div id="oth-${o.id}" class="col">
        <div class="box">
          <div id="oth-kb-${o.id}" class="kb" data-layout-allow-overflow>
            <video id="oth-vid-${o.id}" class="clip vid" data-start="0" data-duration="${dur}" data-track-index="0" src="assets/clips/${o.clip}.mp4" muted playsinline></video>
          </div>
        </div>
        <div class="bar" style="background:${o.color}"></div>
        <p class="who">${o.label}</p>
      </div>`).join("\n");
  const body = `    <p id="oth-cap" class="clip cap" data-start="0" data-duration="${dur}" data-track-index="1">다른 나라 또래들이 겪는 서로 다른 어려움도 살아 볼 수 있습니다.</p>
    <div id="oth-row" class="row">
${cols}
    </div>`;
  const tw = [
    IN("#oth-cap", 0.5),
    ...OTHERS.flatMap((o, i) => [
      `tl.fromTo("#oth-${o.id}", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${r(0.15 + i * 0.15)});`,
      `tl.fromTo("#oth-kb-${o.id}", { scale: 1 }, { scale: 1.02, duration: ${dur}, ease: "none" }, 0);`,
    ]),
    OUT("#oth-cap", 5.75),
  ];
  writeFileSync(join(DIR, "others.html"), file("others", dur, CSS, body, tw));
}

// ── S9. 시오네와 닫는 질문 (58.5–64.0초, 5.5초) ──
{
  const dur = 5.5;
  const body = `    <div id="sn-panel" class="panel">
      <div id="sn-kb" class="kb" data-layout-allow-overflow>
        <video id="sn-media" class="clip media" data-start="0" data-duration="4.6" data-track-index="0" src="assets/clips/04-tuvalu-end.mp4" muted playsinline></video>
        <img id="sn-still" class="clip media" data-start="4.55" data-duration="0.95" data-track-index="0" src="assets/clips/04-tuvalu-last.jpg" alt="시오네" />
      </div>
    </div>
    <div id="sn-text" class="clip text" data-start="0" data-duration="${dur}" data-track-index="1">
      <p id="sn-place" class="place">투발루 바이투푸섬 · 시오네, 13살</p>
      <p id="sn-l1" class="close-line close-l1">내일,</p>
      <p id="sn-l2" class="close-line close-l2">우리들의 하루는 어떻게 될까요?</p>
      <i id="sn-band" class="band" style="background:#1f7f7c"></i>
    </div>`;
  const tw = [
    `tl.fromTo("#sn-panel", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.inOut" }, 0);`,
    `tl.fromTo("#sn-kb", { scale: 1 }, { scale: 1.02, duration: ${dur}, ease: "none" }, 0);`,
    IN("#sn-place", 0.4),
    IN("#sn-l1", 0.7),
    IN("#sn-l2", 0.9),
    `tl.fromTo("#sn-band", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, 0.95);`,
    `tl.to(["#sn-place", "#sn-l1", "#sn-l2", "#sn-band"], { opacity: 0, duration: 0.25, ease: "power2.in" }, 5.2);`,
  ];
  writeFileSync(join(DIR, "sione-close.html"), file("sione-close", dur, PERSON_CSS, body, tw));
}

// ── S10. 12명 사진 줄 + 타이틀 (64.0–69.5초, 5.5초) → 페이드인 후 1.1초 검은 화면 페이드아웃 ──
{
  const dur = 5.5;
  const CSS = `${HERO_CSS}
    .title-box { position: absolute; left: 110px; top: 604px; width: 1700px; text-align: center; }
    .sub { font-size: 36px; font-weight: 500; color: #5c5c5c; letter-spacing: -0.01em; line-height: 1.3; }
    .main { margin-top: 16px; font-size: 112px; font-weight: 700; color: #111111; letter-spacing: -0.04em; line-height: 1.1; }
    .voice-credit { position: absolute; right: 64px; bottom: 38px; font-size: 18px; font-weight: 500; color: #66655f; letter-spacing: -0.01em; }
    .fadeout { position: absolute; inset: 0; background: #000000; opacity: 0; pointer-events: none; z-index: 90; }`;
  const photos = HERO.map((c) => `        <figure class="hero-photo">
          <img src="assets/cast/${c.id}.jpg" alt="${c.name}" />
          <figcaption class="hero-cap"><strong>${c.name}</strong><span>${c.country}</span></figcaption>
        </figure>`).join("\n");
  const body = `    <div id="fin-hero" class="clip hero-window" data-hold data-start="0" data-duration="${dur}" data-track-index="0">
      <div id="fin-track" class="hero-track" data-layout-allow-overflow>
${photos}
      </div>
    </div>
    <div id="fin-title" class="clip title-box" data-hold data-start="0" data-duration="${dur}" data-track-index="1">
      <p id="fin-sub" class="sub">도덕 · 인권 수업용</p>
      <h1 id="fin-main" class="main">다른 곳의 하루</h1>
    </div>
    <p id="fin-voice" class="voice-credit" data-layout-ignore>목소리: AI 음성 (Gemini TTS)</p>
    <div id="fin-black" class="fadeout"></div>`;
  const tw = [
    `tl.fromTo("#fin-hero", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, 0);`,
    `tl.fromTo("#fin-track", { x: 0 }, { x: -140, duration: ${dur}, ease: "none" }, 0);`,
    IN("#fin-sub", 1.0),
    IN("#fin-main", 1.0),
    `tl.fromTo("#fin-voice", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.2);`,
    `tl.fromTo("#fin-black", { opacity: 0 }, { opacity: 1, duration: 1.1, ease: "power2.inOut" }, 4.4);`,
  ];
  writeFileSync(join(DIR, "finale.html"), file("finale", dur, CSS, body, tw));
}

// v3.1에서 쓰던 불필요한 장면 파일 정리
for (const old of ["app-scene.html", "options.html", "app-reflect.html"]) {
  const p = join(DIR, old);
  if (existsSync(p)) rmSync(p);
}

console.log("B-plan v4 9 scenes written (S2..S10, 69.5s)");
