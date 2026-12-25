"use strict";
const identity = "Spool";
const captions = [
  [
    0.321,
    5.101,
    "Spool tracks your time by activity, right in your Mac’s menu bar.",
    "Spool은 Mac 메뉴 막대에서 활동별로 시간을 기록해요.",
  ],
  [
    5.523,
    8.89,
    "Start with your desktop apps, or connect Chrome.",
    "Mac 앱만으로 시작해도 되고, Chrome을 연결해도 돼요.",
  ],
  [
    9.321,
    14.275,
    "Spool groups your open tabs into activities like studying, research, and coding.",
    "열려 있는 탭을 공부, 연구, 코딩 같은 활동으로 묶어 줘요.",
  ],
  [
    14.697,
    18.853,
    "Watch a lecture, and your study timer starts automatically.",
    "강의를 보면 공부 시간이 자동으로 기록돼요.",
  ],
  [
    19.275,
    23.706,
    "A travel video in the same tab? That counts as a break.",
    "같은 탭에서 여행 영상을 틀면 휴식으로 바뀌죠.",
  ],
  [
    24.138,
    28.202,
    "Ready to code? Jump straight to your editor from the menu bar.",
    "이제 코딩할까요? 메뉴 막대에서 편집기로 바로 이동하세요.",
  ],
  [
    28.606,
    33.477,
    "Lock the timer to Coding, and reading the documentation counts toward the same task.",
    "코딩에 타이머를 고정하면 개발 문서를 읽는 시간도 코딩에 포함돼요.",
  ],
  [33.89, 36.22, "If Spool’s unsure, you can decide later.", "분류가 애매한 페이지는 나중에 확인하세요."],
  [36.459, 38.44, "It learns from your choices.", "다음에 비슷한 페이지를 분류할 때 참고해요."],
  [38.88, 41.35, "At the end of the day, open your recap.", "하루를 마칠 때 ‘하루 돌아보기’를 열어 보세요."],
  [
    41.62,
    45.37,
    "See what you worked on, and when you switched gears.",
    "무슨 일을 하다가 언제 다른 일로 넘어갔는지 볼 수 있어요.",
  ],
  [
    45.79,
    48.38,
    "You can exclude sites or pause anytime.",
    "원하는 사이트를 제외하거나 언제든 기록을 멈출 수 있어요.",
  ],
  [48.58, 50.78, "Spool can group your tabs", "Spool은 탭을 분류할 때"],
  [
    50.78,
    53.07,
    "with Apple’s on-device language model.",
    "Mac에 내장된 Apple의 언어 모델을 활용할 수 있어요.",
  ],
  [53.36, 56.04, "Your activity history stays on your Mac.", "활동 기록은 내 Mac에만 남아요."],
  [56.44, 57.22, "Spool.", "Spool."],
  [57.4, 59.66, "See where your time goes.", "어디에 시간을 썼는지 한눈에."],
];
const $ = (q) => document.querySelector(q),
  $$ = (q) => Array.from(document.querySelectorAll(q));
let ko = new URLSearchParams(location.search).get("lang") === "ko";
const t = (a, b) => (ko ? b : a),
  tr = (str) => str.split("|")[ko ? 1 : 0];
const icons = {
  sound: '<path d="M11 4 6 9H3v6h3l5 5ZM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  silent: '<path d="M11 4 6 9H3v6h3l5 5ZM16 9l6 6m0-6-6 6"/>',
  globe:
    '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.8 12h18.4"/>',
  play: '<path d="M5 4a1.7 1.7 0 0 1 2.55-1.48l13 8a1.7 1.7 0 0 1 0 2.96l-13 8A1.7 1.7 0 0 1 5 20Z" fill="currentColor" stroke="none"/>',
  pause: '<path stroke-width="3.2" d="M8 5v14m8-14v14"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  down: '<path d="M12 3v17m-6-6 6 6 6-6"/>',
  right: '<path d="m9 5 7 7-7 7" stroke-width="2.3"/>',
  cursor: '<path d="m4 3 16 10-7 1-4 7Z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M11 11h1v5h1m-1-9v.35" stroke-width="2.2"/>',
  merge: '<path d="M6 21c0-8 12-7 12-15V3m-4 4 4-4 4 4M6 3c0 4 1 6 3 7.5M15 15l3 3v3"/>',
  chart:
    '<rect x="3" y="10" width="4" height="10" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><rect x="17" y="7" width="4" height="13" rx="1"/>',
  assign: '<path d="M13 4H6a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h7m-3-8h12m-5-5 5 5-5 5"/>',
  shield: '<path d="M12 2 4 5v6q0 7 8 11 8-4 8-11V5Zm-4 9 3 3 5-5"/>',
  expand: '<path d="M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7"/>',
  x: '<path d="M5 5l14 14M5 19 19 5"/>',
  download: '<path d="M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  yt: '<rect x="1" y="4" width="22" height="16" rx="5" fill="currentColor" stroke="none"/><path d="m10 8 6 4-6 4Z" fill="white" stroke="none"/>',
  note: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M4 8h16M8 12h8m-8 4h5"/>',
  code: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6m-4-15-2 18"/>',
  tabs: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18m-12 0V4"/>',
  timer: '<circle cx="12" cy="13" r="8.5"/><path d="M10 2h4m-2 7v4l3 2"/>',
  book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  sun: '<circle cx="12" cy="12" r="4.6"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
  icons[k] +
  "</svg>";
const glyph = (k) => '<i data-i="' + k + '" class="' + k + '">' + icon(k) + "</i>";
$$("i[data-i]").forEach((n) => (n.innerHTML = icon(n.dataset.i)));
const features = [
  [
    "tabs",
    "welcome",
    "Start with your open tabs|열린 탭으로 시작하기",
    "Start with the apps you already use. Connect Chrome if you want Spool to tell individual tabs apart.|Mac 앱만으로도 시작할 수 있어요. 탭별로 시간을 나눠 보려면 Chrome을 연결하세요.",
    "Chrome is optional. You can connect it later.|Chrome은 필요할 때 나중에 연결해도 돼요.",
  ],
  [
    "book",
    "review",
    "Group tabs by activity|활동별로 탭 묶기",
    "A lecture and its notes belong together. Spool groups them under Study, even if they’re on different sites. Double-click any activity to rename it.|강의 영상과 필기 노트는 서로 다른 사이트에 있어도 공부로 묶여요. 활동 이름은 더블클릭해서 바꿀 수 있어요.",
    "Review the suggested groups before starting the timer.|기록을 시작하기 전에 추천받은 활동을 확인하세요.",
  ],
  [
    "cursor",
    "page",
    "Assign a page or a site|페이지와 사이트 구분하기",
    "Mark one lecture as Study and leave the rest of YouTube open. A site rule sets a default for every page, and your individual choices still take priority.|유튜브에서 강의 한 편만 공부로 지정할 수 있어요. 사이트 전체에 규칙을 만들어도 페이지별로 정한 활동이 우선해요.",
    "A single video can keep its own activity.|같은 사이트에서도 영상마다 다른 활동을 지정할 수 있어요.",
  ],
  [
    "timer",
    "day",
    "Follow your focus|일하는 흐름 따라가기",
    "The timer follows you from a lecture to your editor. Reading docs for the same project? Lock the timer to Coding until you’re done.|강의를 듣다 편집기를 열면 타이머도 코딩으로 바뀌어요. 같은 프로젝트의 문서를 읽을 때는 코딩에 고정해 두세요.",
    "A timeline of visits and time spent on each activity.|활동별 시간과 방문 기록을 시간순으로 확인해요.",
  ],
  [
    "chart",
    "reading",
    "Decide when you’re ready|미분류 페이지는 나중에",
    "When a page is hard to place, Spool saves the time for later. Pick an activity in Review. With memory on, your choice helps with similar pages too.|분류가 애매해도 시간은 기록해 둬요. 나중에 기록에서 활동을 고르면 돼요. 메모리를 켜 두면 비슷한 페이지를 분류할 때도 참고해요.",
    "The Line 04 was for class. Assign its nine minutes to Study.|‘The Line 04’는 수업 자료였어요. 읽는 데 쓴 9분을 공부로 분류해요.",
  ],
  [
    "sun",
    "flow",
    "Replay your day|하루 돌아보기",
    "Find your longest stretch of work or see exactly when you switched tasks. Pick an hour to see the tabs and apps you used.|가장 오래 집중한 시간과 다른 일로 넘어간 순간을 살펴보세요. 시간대를 누르면 그때 열어 본 탭과 앱이 보여요.",
    "See when you took a break and when you returned to the lecture.|언제 쉬었다가 강의로 돌아갔는지 확인하세요.",
  ],
  [
    "merge",
    "site",
    "Merge and reuse activities|활동 합치고 다시 쓰기",
    "Combine related activities without losing time or saved rules. Archived activities can return when you reopen their tabs.|비슷한 활동을 합쳐도 기록한 시간과 규칙은 그대로 남아요. 보관한 활동은 연결된 탭을 다시 열면 돌아와요.",
    "Open Merge from the top right of Assign or beside Activities in the timer.|분류 창 오른쪽 위나 타이머의 활동 옆에서 합치기를 열 수 있어요.",
  ],
];
const faq = [
  [
    "Can the same tab change activities?|같은 탭에서 다른 페이지를 열면 어떻게 되나요?",
    "Yes. A page assignment follows the page. If you switch from a lecture to a different video in the same tab, " +
      identity +
      " considers the new video separately. Go back and your lecture keeps its saved assignment.|강의 영상을 공부로 지정한 뒤 같은 탭에서 다른 영상을 열면 새 영상은 따로 분류해요. 처음 강의로 돌아오면 저장해 둔 활동이 다시 적용돼요.",
  ],
  [
    "How do I teach " + identity + " a preference?|분류 기준을 직접 알려 줄 수 있나요?",
    "Write a memory such as “Put linear algebra lectures under Study.” Review the suggested filters and activity before saving. Use a site rule when every page on a site should share a default.|메모리에 ‘선형대수 강의는 공부로 분류해 줘’처럼 적고, 제안된 조건과 활동을 확인한 뒤 저장하세요. 한 사이트의 모든 페이지에 같은 기본 활동을 쓰려면 사이트 규칙을 만들면 돼요.",
  ],
  [
    "What do I need to run " + identity + "?|어떤 Mac에서 쓸 수 있나요?",
    "" +
      identity +
      " runs on macOS 14 or later. The on-device language model needs macOS 26 and an available Apple Intelligence model. Manual assignments and saved rules work independently.|macOS 14 이상에서 사용할 수 있어요. 기기 내 언어 모델을 쓰려면 macOS 26과 사용 가능한 Apple Intelligence 모델이 필요해요. 수동 분류와 저장한 규칙은 따로 작동해요.",
  ],
  [
    "Which permissions does it need?|어떤 권한이 필요한가요?",
    "Chrome tab access uses macOS Automation. Detailed window access uses Accessibility. You can start with apps only. To connect later, open the timer’s ••• menu and choose Window Access.|Chrome 탭을 보려면 자동화 권한이, 창별로 구분하려면 손쉬운 사용 권한이 필요해요. 앱만으로 시작해도 돼요. 나중에 타이머의 ••• 메뉴에서 창 접근 권한을 열어 연결하세요.",
  ],
  [
    "What if I take a long break?|자리를 오래 비우면 어떻게 되나요?",
    "By default, " +
      identity +
      " asks about long stretches without input in the timer after 15 minutes. Keep the time if you were watching a lecture, or trim the end of the visit. You can undo a trim or choose automatic pausing instead.|기본 설정에서는 15분 이상 입력이 없으면 타이머에서 시간을 확인할 수 있어요. 강의를 보고 있었다면 그대로 두고, 자리를 비웠다면 끝부분만 지우세요. 실행 취소와 자동 일시 정지도 지원해요.",
  ],
  [
    "Can I correct or export my time?|기록을 수정하거나 내보낼 수 있나요?",
    "Review lets you move a session, add missing time in an empty gap and undo recent edits. Export a CSV from Settings → Privacy. It lists durations and UTC times without page titles or URLs.|기록에서 활동을 옮기거나 비어 있는 시간에 기록을 추가하고 최근 수정을 취소할 수 있어요. 설정 → 개인정보에서 제목과 주소를 뺀 시간 기록을 CSV로 내보낼 수 있어요.",
  ],
  [
    "Can I use it in Korean?|영어와 한국어를 바꿀 수 있나요?",
    "Yes. Choose English, Korean or your system language in Settings → General. Activity names you wrote stay as you entered them.|네. 설정 → 일반에서 한국어, 영어, 시스템 언어 중 하나를 고르세요. 직접 지은 활동 이름은 그대로 남아요.",
  ],
  [
    "Can I try it without installing?|설치 없이 체험할 수 있나요?",
    "Yes. Switch between the sample tabs in the timer at the top of this page or play the one-minute demo. The website doesn’t access your apps or tabs.|네. 페이지 상단의 타이머에서 예시 탭을 바꿔 보거나 1분 영상을 재생해 보세요. 이 웹사이트는 실제 앱이나 탭에 접근하지 않아요.",
  ],
];
const albums = [
  [
    [
      "privacy",
      "Decide whether to use past choices, titles and projects.|이전 분류와 대화 제목, 프로젝트를 참고할지 정하세요.",
    ],
  ],
  [],
  [
    [
      "site",
      "A site default keeps rules for individual pages intact.|사이트 전체에 적용해도 페이지별 규칙은 유지돼요.",
    ],
  ],
  [
    [
      "general",
      "Set your idle behavior and the daily reminder time.|자리 비움 설정과 하루 돌아보기 알림 시간을 바꿀 수 있어요.",
    ],
  ],
  [
    [
      "counted",
      "The reading brings study time to 31 minutes. The eight-minute break stays separate.|자료를 읽은 시간을 더하면 공부는 총 31분이에요. 휴식 8분은 그대로예요.",
    ],
    [
      "queue",
      "Start with the three longest visits or open the full queue.|오래 머문 세 페이지부터 확인하거나 전체 목록을 열어 보세요.",
    ],
    ["sort", "Preview the time you’ll move before applying changes.|적용하기 전에 옮길 시간을 확인하세요."],
    [
      "once",
      "For a one-off correction, choose This day only. Future assignments stay the same.|오늘 기록만 고치려면 ‘이날만 적용’을 선택하세요. 다음 분류에는 영향을 주지 않아요.",
    ],
  ],
  [
    [
      "switch",
      "Two switches. The lecture and the video that interrupted it.|강의 영상과 잠깐 쉬면서 본 영상을 두 번 오갔어요.",
    ],
    ["recap", "Select an hour from the chart to explore it.|차트에서 시간대를 눌러 자세히 살펴보세요."],
  ],
  [],
];
const slim = matchMedia("(max-width:785px)"),
  figure = $("figure");
let current = 1,
  frame = 0;
function positionFigure() {
  if (slim.matches) {
    const step = $$(".step")[current];
    step.append(figure);
    figure.hidden = step.querySelector("p").hidden;
  } else {
    $(".feature-grid").append(figure);
    figure.hidden = false;
  }
}
slim.addEventListener("change", positionFigure);
function screenshot(key) {
  return "assets/" + (ko ? "ko" : "en") + "-" + key + ".webp?v=b33";
}
function flip(n) {
  const [, original, title, , line] = features[current];
  const album = [[original, line], ...albums[current]];
  frame = (n + album.length) % album.length;
  const [key, caption] = album[frame];
  const screen = $("#screen");
  $("#gallery").hidden = album.length === 1;
  $("#position").textContent = frame + 1 + " / " + album.length;
  screen.src = screenshot(key);
  screen.alt = tr(title) + " — " + tr(caption);
  $("#fig").textContent = tr(caption);
  $("#zoom").setAttribute("aria-label", t("Enlarge ", "크게 보기 · ") + tr(title));
  if (!reduced.matches)
    screen.animate(
      [
        { opacity: 0.35, transform: "scale(.945) translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 410, easing: "cubic-bezier(.2,.75,.2,1)" },
    );
}
$("#prev").onclick = () => flip(frame - 1);
$("#next").onclick = () => flip(frame + 1);
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
function select(i, go = false) {
  current = i;
  $$(".step").forEach((s, k) => {
    s.querySelector("button").setAttribute("aria-expanded", k === i);
    s.querySelector("p").hidden = k !== i;
  });
  positionFigure();
  flip(0);
  if (go) (slim.matches ? $$(".step")[i] : $("#features")).scrollIntoView({ block: "start" });
}
const viewer = $("#viewer");
// A tour close-up has its own selection so it won't move the features below.
let tourFrame = null;
function previewScreen(delta = 0) {
  const img = viewer.querySelector("img");
  if (tourFrame !== null) {
    const i = features.findIndex((feature) => feature[1] === "flow");
    const album = [["flow", features[i][4]], ...albums[i]];
    tourFrame = (tourFrame + delta + album.length) % album.length;
    const [key, caption] = album[tourFrame];
    img.src = screenshot(key);
    img.alt = tr(caption);
    viewer.querySelector("b").textContent = tr(features[i][2]);
    $(".viewer-nav").hidden = false;
    $(".viewer-nav span").textContent = tourFrame + 1 + " / " + album.length;
    $("#viewer-note").textContent = tr(caption);
    return;
  }
  if (delta) flip(frame + delta);
  img.src = $("#screen").src;
  img.alt = $("#screen").alt;
  viewer.querySelector("b").textContent = tr(features[current][2]);
  $(".viewer-nav").hidden = $("#gallery").hidden;
  $(".viewer-nav span").textContent = $("#position").textContent;
  $("#viewer-note").textContent = $("#fig").textContent;
}
function openViewer(start) {
  tourFrame = start;
  previewScreen();
  viewer.showModal();
}
$("#zoom").onclick = () => openViewer(null);
$(".recap").onclick = () => openViewer(1);
$("#back-screen").onclick = () => previewScreen(-1);
$("#next-screen").onclick = () => previewScreen(1);
viewer.onkeydown = (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    previewScreen(event.key === "ArrowRight" ? 1 : -1);
  }
};
$("#review").onclick = () => select(4, true);
$("#assign").onclick = () => select(2, true);
$("#merge").onclick = () => select(6, true);
$("#total").onclick = () => select(3, true);
const acts = [
  ["Study|공부", "#709584", 1508, [
    ["yt", "Linear Algebra Lecture 1|선형대수학 1강", "youtube.com"],
    ["note", "Lecture notes|강의 노트", "docs.google.com"],
  ]],
  ["Coding|코딩", "#b59063", 0, [
    ["code", "Code editor|코드 편집기", ""],
    ["globe", "Swift documentation|Swift 문서", "developer.apple.com"],
  ]],
  ["Research|연구", "#8576b4", 0, [["book", "Attention Is All You Need", "arxiv.org"]]],
  ["Break|휴식", "#8296bc", 0, [["yt", "A walk through Kyoto|교토 산책", "youtube.com"]]],
];
let mode = "follow",
  active = 0,
  focus = 0,
  tab = 0,
  expanded = 0,
  elapsed = 1508,
  last = Date.now();
const pad = (n) => String(n).padStart(2, "0");
function short(sec) {
  if (sec < 60) return sec + t("s", "초");
  let h = Math.floor(sec / 3600),
    m = Math.floor(sec / 60) % 60;
  return (h ? h + t("h ", "시간 ") : "") + (m || !h ? m + t("m", "분") : "");
}
function write(node, value) {
  if (node.textContent !== value) node.textContent = value;
}
function tick() {
  const diff = Math.floor((Date.now() - last) / 1000);
  last += diff * 1000;
  if (mode !== "pause") {
    acts[active][2] += diff;
    elapsed += diff;
  }
  const tm =
    (elapsed >= 3600 ? Math.floor(elapsed / 3600) + ":" : "") +
    pad(Math.floor(elapsed / 60) % 60) +
    ":" +
    pad(elapsed % 60);
  const marks = $(".clock-face").children;
  if (marks.length) {
    const hand = Math.floor(((elapsed % 60) * marks.length) / 60);
    if (!marks[hand].classList.contains("hand")) {
      $(".clock-face .hand")?.classList.remove("hand");
      marks[hand].classList.add("hand");
    }
  }
  $("#seconds").setAttribute("stroke-dashoffset", 60 - (elapsed % 60));
  write($("#clock"), mode === "pause" ? "00:00" : tm);
  write($("#mini-time"), tm);
  write($("#total-time"), short(acts.reduce((n, a) => n + a[2], 0)));
  $$(".duration").forEach((n, i) => write(n, short(acts[i][2])));
}
function reflect() {
  const name = mode === "pause" ? t("Paused", "일시 정지") : tr(acts[active][0]);
  $("#now-name").textContent = $("#mini-name").textContent = name;
  $(".example").style.setProperty("--col", mode === "pause" ? "#8c978e" : acts[active][1]);
  $(".mini").dataset.status = mode;
  $("#locked").hidden = mode !== "lock";
  $("[data-mode=lock] span").textContent =
    mode === "lock" ? t("Unlock", "고정 해제") : t("Lock slot", "활동 고정");
  $$("#mode button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  $$(".group").forEach((g, i) => {
    g.classList.toggle("current", active === i && mode !== "pause");
    g.querySelector(".row").setAttribute("aria-expanded", expanded === i);
    g.querySelector(".children").inert = expanded !== i;
    g.querySelectorAll(".tab").forEach((b, k) => {
      b.classList.toggle("active", focus === i && tab === k);
      b.setAttribute("aria-pressed", b.classList.contains("active"));
    });
  });
  $$("[data-sample]").forEach((b) =>
    b.setAttribute("aria-pressed", tab === 0 && focus === Number(b.dataset.sample)),
  );
  $(".demo-stage").classList.toggle("paused", mode === "pause");
  $("#reason").textContent =
    mode === "follow"
      ? t("Following the selected tab or app.", "선택한 탭이나 앱을 따라 기록해요.")
      : mode === "lock"
        ? t("Time stays with " + name + " when you switch tabs.", name + " 활동에 고정해서 기록해요.")
        : t(
            "Tracking is paused. Choose Follow focus to resume.",
            "기록을 멈췄어요. 자동 기록을 누르면 다시 시작해요.",
          );
  $("#hint").textContent =
    mode === "pause"
      ? t("Paused · Choose Follow focus to resume", "일시 정지 · 자동 기록을 누르면 다시 시작해요")
      : mode === "lock"
        ? t("Locked to " + name + " · Try another tab", name + "에 고정됨 · 다른 탭을 눌러 보세요")
        : t("Tracking " + name, name + " 기록 중");
  tick();
}
function follow() {
  if (active !== focus) {
    active = focus;
    elapsed = 0;
  }
}
$$("#mode button").forEach(
  (b) =>
    (b.onclick = () => {
      tick();
      if (mode === "pause" && b.dataset.mode !== "pause") elapsed = 0;
      mode = mode === "lock" && b.dataset.mode === "lock" ? "follow" : b.dataset.mode;
      if (mode === "follow") follow();
      reflect();
    }),
);
$("#explain").onclick = () => {
  let r = $("#reason");
  r.hidden = !r.hidden;
  $("#explain").setAttribute("aria-expanded", !r.hidden);
};
function focusSample(i, k) {
  tick();
  focus = i;
  tab = k;
  expanded = i;
  if (mode === "follow") follow();
  reflect();
}
$$("[data-sample]").forEach((b) => {
  b.onclick = () => focusSample(Number(b.dataset.sample), 0);
});
function buildTimer() {
  $("#activities").innerHTML = acts
    .map(
      ([name, col, sec, tabs], i) =>
        '<div class="group" style="--col:' +
        col +
        '"><button class="row" aria-controls="child' +
        i +
        '" data-n="' +
        (i + 1) +
        '">' +
        tr(name) +
        '<span class="tab-count">' + tabs.length + '</span>' +
        glyph("right") +
        '<span class="duration"></span>' +
        '</button><div id="child' +
        i +
        '" class="children"><div>' +
        tabs
          .map(
            ([ic, title, site]) =>
              '<button class="tab">' + glyph(ic) + '<span>' +
              (title.includes("|") ? tr(title) : title) +
              (site ? '<small>' + site + '</small>' : '') + '</span></button>',
          )
          .join("") +
        "</div></div></div>",
    )
    .join("");
  $$(".group").forEach((g, i) => {
    g.querySelector(".row").onclick = () => {
      expanded = expanded === i ? -1 : i;
      reflect();
    };
    g.querySelectorAll(".tab").forEach((b, k) => (b.onclick = () => focusSample(i, k)));
  });
  reflect();
}
const movie = $("#movie"),
  video = $("video");
const reels = $$(".reels button"),
  seek = $("#seek");
const tracks = ["en", "ko"].map((lang, i) => {
  const trk = video.addTextTrack("captions", i ? "한국어" : "English", lang);
  for (const row of captions) trk.addCue(new VTTCue(row[0], row[1], row[2 + i]));
  trk.oncuechange = caption;
  return trk;
});
let subtitle = -1,
  currentReel = -1,
  animation = 0;
function caption() {
  const text = tracks[subtitle]?.activeCues?.[0]?.text || "";
  if ($("#subtitle").textContent !== text) $("#subtitle").textContent = text;
}
// Keep captions out of the artwork in the inline player. Native video takes over in full screen.
function sub(i) {
  subtitle = i;
  tracks.forEach((trk, j) => (trk.mode = i === j ? (video.controls ? "showing" : "hidden") : "disabled"));
  $("#cc").textContent = ["CC · " + t("Off", "끄기"), "CC · EN", "CC · 한국어"][i + 1];
  $("#cc").setAttribute("aria-label", t("Switch captions", "자막 변경") + " · " + $("#cc").textContent);
  $("#subtitle").style.visibility = subtitle < 0 ? "hidden" : "visible";
  caption();
}
function playerState() {
  const play = video.paused || video.ended;
  $("#toggle").innerHTML = icon(play ? "play" : "pause");
  $("#toggle").setAttribute("aria-label", play ? t("Play", "재생") : t("Pause", "일시 정지"));
  $("#mute").innerHTML = glyph(video.muted ? "silent" : "sound");
  $("#mute").setAttribute("aria-label", video.muted ? t("Unmute", "음소거 해제") : t("Mute", "음소거"));
  cancelAnimationFrame(animation);
  if (!play) animation = requestAnimationFrame(advance);
  syncPosition();
}
function syncPosition() {
  const sec = Math.min(60, video.currentTime);
  const stamp = Math.floor(sec / 60) + ":" + pad(Math.floor(sec % 60));
  if ($("#playhead").textContent !== stamp) {
    $("#playhead").textContent = stamp;
    seek.setAttribute("aria-valuetext", stamp);
  }
  if (seek.valueAsNumber !== Math.round(sec * 10) / 10) {
    seek.value = sec;
    seek.style.setProperty("--played", (sec / 60) * 100 + "%");
  }
  const chapter = reels.reduce((last, button, i) => (sec >= Number(button.dataset.start) ? i : last), 0);
  if (chapter !== currentReel) {
    currentReel = chapter;
    reels.forEach((button, i) => button.setAttribute("aria-current", i === chapter));
  }
}
function advance() {
  syncPosition();
  if (!video.paused && movie.open) animation = requestAnimationFrame(advance);
}
function playFilm() {
  video.play().catch(() => {
    if (video.error)
      $("#subtitle").textContent = t(
        "Couldn’t play the film. Try the download above.",
        "재생할 수 없어요. 위의 다운로드 버튼을 눌러 보세요.",
      );
  });
}
function toggleFilm() {
  if (video.paused) playFilm();
  else video.pause();
}
function nativePlayer(on) {
  video.controls = on;
  sub(subtitle);
}
function fullscreen() {
  nativePlayer(true);
  if (video.requestFullscreen) video.requestFullscreen().catch(() => nativePlayer(false));
  else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
}
video.addEventListener("fullscreenchange", () => nativePlayer(document.fullscreenElement === video));
video.addEventListener("webkitbeginfullscreen", () => nativePlayer(true));
video.addEventListener("webkitendfullscreen", () => nativePlayer(false));
video.addEventListener("enterpictureinpicture", () => nativePlayer(true));
video.addEventListener("leavepictureinpicture", () => nativePlayer(false));
for (const event of ["play", "pause", "ended", "volumechange"]) video.addEventListener(event, playerState);
video.addEventListener("seeked", syncPosition);
$("#cc").onclick = () => sub(((subtitle + 2) % 3) - 1);
$("#toggle").onclick = toggleFilm;
video.onclick = () => {
  if (!video.controls) toggleFilm();
};
$("#mute").onclick = () => {
  video.muted = !video.muted;
};
$("#full").onclick = fullscreen;
$("#full").hidden = !(video.requestFullscreen || video.webkitEnterFullscreen);
seek.oninput = () => {
  video.currentTime = seek.valueAsNumber;
  seek.style.setProperty("--played", (seek.valueAsNumber / 60) * 100 + "%");
  syncPosition();
};
seek.onkeydown = (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    video.currentTime = Math.max(0, Math.min(60, video.currentTime + (event.key === "ArrowLeft" ? -1 : 1)));
  }
};
reels.forEach((button) => {
  button.onclick = () => {
    video.currentTime = Number(button.dataset.start);
    syncPosition();
    playFilm();
  };
});
movie.onkeydown = (event) => {
  if (event.metaKey || event.altKey || event.ctrlKey || video.controls) return;
  const key = event.key.toLowerCase();
  if (key === "k" || (key === " " && !event.target.closest("button,a,input"))) toggleFilm();
  else if (key === "m") video.muted = !video.muted;
  else if (key === "f") fullscreen();
  else if ((key === "arrowleft" || key === "arrowright") && event.target !== seek)
    video.currentTime = Math.min(60, Math.max(0, video.currentTime + (key === "arrowleft" ? -5 : 5)));
  else return;
  event.preventDefault();
};
$$("[data-play]").forEach((b) => {
  b.onclick = () => {
    movie.showModal();
    movie.focus({ preventScroll: true });
    nativePlayer(false);
    if (video.ended) video.currentTime = 0;
    playerState();
    playFilm();
  };
});
movie.onclose = () => {
  video.pause();
  cancelAnimationFrame(animation);
};
$$("dialog").forEach((d) => {
  d.querySelector("button.close").onclick = () => d.close();
  d.onclick = (e) => {
    if (e.target === d) {
      let p = d.getBoundingClientRect();
      if (e.clientX < p.left || e.clientX > p.right || e.clientY < p.top || e.clientY > p.bottom) d.close();
    }
  };
});
function language() {
  document.documentElement.lang = ko ? "ko" : "en";
  document.title = t(
    "" + identity + " — See where your time goes",
    "" + identity + " — 어디에 시간을 썼는지 한눈에",
  );
  $$("[data-t]").forEach((e) => (e.textContent = tr(e.dataset.t)));
  $$("[data-a]").forEach((e) => e.setAttribute("aria-label", tr(e.dataset.a)));
  $("#gatekeeper").href = t(
    "https://support.apple.com/en-us/102445",
    "https://support.apple.com/ko-kr/102445",
  );
  $("#recap-screen").src = screenshot("flow");
  $("#lang span").textContent = t("한국어", "English");
  $(".feature-grid").append(figure);
  $("#steps").innerHTML = features
    .map(
      ([ic, key, title, para], i) =>
        '<div class="step"><button aria-controls="feature' +
        i +
        '">' +
        glyph(ic) +
        tr(title) +
        '</button><p id="feature' +
        i +
        '">' +
        tr(para) +
        "</p></div>",
    )
    .join("");
  $$(".step > button").forEach(
    (b, i) =>
      (b.onclick = () => {
        if (current === i) {
          const open = b.getAttribute("aria-expanded") === "true";
          b.setAttribute("aria-expanded", !open);
          b.nextElementSibling.hidden = open;
          positionFigure();
        } else if (slim.matches) {
          const before = b.getBoundingClientRect().top;
          select(i);
          const shift = b.getBoundingClientRect().top - before;
          if (Math.abs(shift) > 1) scrollBy({ top: shift, behavior: "instant" });
          if (before > innerHeight * 0.68)
            b.scrollIntoView({ block: "center", behavior: reduced.matches ? "instant" : "smooth" });
        } else select(i);
      }),
  );
  $("#answers").innerHTML = faq
    .map(([q, a]) => "<details><summary>" + tr(q) + "</summary><p>" + tr(a) + "</p></details>")
    .join("");
  select(current);
  buildTimer();
  sub(ko ? 1 : 0);
}
$("#lang").onclick = () => {
  ko = !ko;
  const url = new URL(location.href);
  url.searchParams.set("lang", ko ? "ko" : "en");
  try {
    history.replaceState(null, "", url);
  } catch {
    /* Local files can restrict history changes. */
  }
  language();
};
language();
setInterval(tick, 1000);

// Compare locally, without sending the selected disk image to the site.
const localCheck = $("#local-check");
if (window.crypto?.subtle) {
  localCheck.hidden = false;
  const picker = localCheck.querySelector("input");
  const choose = localCheck.querySelector("button");
  const result = localCheck.querySelector("output");
  const showResult = (message) => {
    result.dataset.t = message;
    result.textContent = tr(message);
  };
  choose.onclick = () => picker.click();
  picker.onchange = async () => {
    const file = picker.files[0];
    if (!file) return;
    picker.value = "";
    choose.disabled = true;
    try {
      showResult("Checking…|확인 중…");
      const expected = $(".checksum code").textContent.trim();
      // Reject oversized or unrelated files before reading them into memory.
      let matches = false;
      if (file.size < 64 * 1024 * 1024 && file.name.toLowerCase().endsWith(".dmg")) {
        const bytes = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
        const hash = Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
        matches = hash === expected;
      }
      showResult(
        matches
          ? "The file matches this beta.|이 베타 버전과 일치해요."
          : "This file doesn’t match. Don’t open it.|파일이 일치하지 않아요. 열지 마세요.",
      );
    } catch {
      showResult("Couldn’t read the file. Try again.|파일을 읽지 못했어요. 다시 시도해 주세요.");
    } finally {
      choose.disabled = false;
    }
  };
}
