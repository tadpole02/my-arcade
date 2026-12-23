(() => {
  'use strict';

  const { DECOS, CATEGORIES, buildDefs } = window.XMAS;
  const DECO = Object.fromEntries(DECOS.map((d) => [d.id, d]));
  const W = 600, H = 800;
  const FONT = "Georgia, 'Times New Roman', 'Malgun Gothic', 'Apple SD Gothic Neo', serif";
  const STORE_KEY = 'xmas-card:v1';
  const MAIL_KEY = 'xmas-card:mail:v1';

  const $ = (s, el = document) => el.querySelector(s);
  const svg = $('#card');
  const L = {
    defs: $('#defs'), bg: $('#bg-layer'), tree: $('#tree-layer'),
    text: $('#text-layer'), deco: $('#deco-layer'), overlay: $('#overlay'),
  };

  /* ---------------- 테마 ---------------- */

  const BG_THEMES = {
    midnight: { name: '미드나잇 블루', top: '#0b1a3a', bottom: '#2a4f8a', glow: '#6d9be0', title: '#ffe9a8', pattern: 'stars' },
    burgundy: { name: '와인 레드',     top: '#43091a', bottom: '#8e1b2e', glow: '#ff9a7a', title: '#ffe9a8', pattern: 'dots' },
    forest:   { name: '딥 포레스트',   top: '#0a2a20', bottom: '#1f6b4f', glow: '#86d9b0', title: '#fff3c4', pattern: 'stars' },
    snow:     { name: '스노우 화이트', top: '#cfe6f7', bottom: '#ffffff', glow: '#ffffff', title: '#b71c1c', pattern: 'flakes' },
  };
  const TREE_THEMES = {
    classic: { name: '클래식 그린', light: '#4cae5c', dark: '#1b5e20', snow: false },
    snowy:   { name: '눈 덮인 트리', light: '#43a255', dark: '#17501c', snow: true },
    mint:    { name: '민트 파스텔', light: '#c3f0df', dark: '#4fae8c', snow: false },
    pink:    { name: '핑크 파스텔', light: '#ffd6e5', dark: '#e57fa5', snow: false },
    gold:    { name: '샴페인 골드', light: '#fcebb0', dark: '#b8892b', snow: false },
  };

  // 트리 층: [꼭짓점 y, 밑변 y, 밑변 절반 너비]  (아래층부터)
  const TIERS = [[330, 600, 200], [225, 455, 150], [150, 312, 98]];

  /* ---------------- 추천 세트 ---------------- */

  const TOP_SPOT = [300, 150];
  const GARLAND_SPOTS = [[300, 278, 0.56], [300, 405, 0.85], [300, 535, 1.1]];
  const ORN_SPOTS = [
    [300, 228],
    [272, 262], [328, 262],
    [250, 300], [300, 304], [350, 300],
    [252, 352], [300, 360], [348, 352],
    [205, 428], [255, 432], [345, 432], [395, 428],
    [225, 488], [300, 482], [375, 488],
    [165, 566], [228, 560], [300, 568], [372, 560], [435, 566],
  ];
  const GROUND_SPOTS = [[208, 662, 1.05], [392, 664, 1.0], [300, 692, 0.85]];

  const PRESETS = [
    {
      id: 'classic', name: '클래식 레드 & 골드', desc: '가장 크리스마스다운 정석 조합',
      colors: ['#e53935', '#f2c14e', '#2e7d32'], bg: 'burgundy', tree: 'classic', top: 'star-gold',
      garland: ['beads-gold', 'beads-gold', 'beads-gold'],
      ornaments: ['ball-red', 'ball-gold', 'bow-red', 'candy-cane', 'ball-striped', 'bell', 'ball-red'],
      ground: ['gift-red', 'gift-green', 'gift-red'],
    },
    {
      id: 'frozen', name: '겨울왕국 블루 & 실버', desc: '반짝이는 눈의 나라 느낌',
      colors: ['#1e88e5', '#d3dce1', '#ffffff'], bg: 'midnight', tree: 'snowy', top: 'star-silver',
      garland: ['beads-silver', 'lights', 'beads-silver'],
      ornaments: ['ball-blue', 'ball-silver', 'snowflake', 'ball-blue', 'bulb-blue', 'ball-silver'],
      ground: ['gift-blue', 'snowman', 'gift-blue'],
    },
    {
      id: 'candy', name: '스윗 캔디랜드', desc: '핑크빛 달콤한 과자 트리',
      colors: ['#f06292', '#ff80ab', '#c17a3a'], bg: 'snow', tree: 'pink', top: 'star-gold',
      garland: ['beads-red', 'lights', 'beads-red'],
      ornaments: ['lollipop', 'ball-pink', 'candy-cane', 'heart', 'gingerbread', 'ball-purple', 'bulb-pink'],
      ground: ['gift-red', 'gift-blue', 'gift-green'],
    },
    {
      id: 'natural', name: '포근한 우드 내추럴', desc: '솔방울과 촛불의 따뜻한 오두막',
      colors: ['#7b4a22', '#2e7d32', '#ffd54f'], bg: 'forest', tree: 'classic', top: 'star-gold',
      garland: ['lights', 'beads-gold', 'lights'],
      ornaments: ['pinecone', 'holly', 'bow-red', 'ball-gold', 'stocking', 'bulb-yellow', 'mitten'],
      ground: ['reindeer', 'gift-green', 'candle'],
    },
  ];

  const MESSAGE_TEMPLATES = [
    { label: '고마운 친구에게', text: '메리 크리스마스! 🎄\n올 한 해 곁에 있어줘서 정말 고마웠어.\n따뜻하고 행복한 연말 보내고, 새해에도 좋은 일만 가득하길 바랄게!' },
    { label: '가족에게', text: '사랑하는 가족에게 ❤️\n늘 든든하게 응원해줘서 고마워요.\n올 크리스마스도 함께라서 행복해요. 건강하고 웃음 가득한 새해 보내요!' },
    { label: '직장 동료에게', text: 'Merry Christmas & Happy New Year! ✨\n올해 함께 일하면서 많이 배우고 즐거웠습니다.\n편안한 연말 보내시고, 내년에도 잘 부탁드려요.' },
    { label: '연인에게', text: '산타 할아버지가 선물 대신 내 마음을 전해달래 🎁\n너와 함께한 모든 날이 크리스마스 같았어.\n앞으로도 반짝이는 날들을 함께 만들자. 사랑해!' },
    { label: '짧고 귀엽게', text: '메리 크리스마스! ⛄\n오늘은 맛있는 거 먹고 푹 쉬기로 약속~ 🍰' },
  ];

  /* ---------------- 상태 ---------------- */

  const uid = () => Math.random().toString(36).slice(2, 9);
  const mk = (type, x, y, s, r = 0) => ({ id: uid(), type, x, y, s, r, f: false });

  const defaultState = () => ({
    bg: 'midnight', tree: 'snowy', title: 'Merry Christmas', to: '', from: '', snow: true,
    items: [mk('star-gold', TOP_SPOT[0], TOP_SPOT[1], 1.25)],
  });

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && Array.isArray(s.items)) {
        const st = { ...defaultState(), ...s };
        st.items = s.items.filter((i) => DECO[i.type]);
        if (!BG_THEMES[st.bg]) st.bg = 'midnight';
        if (!TREE_THEMES[st.tree]) st.tree = 'snowy';
        return st;
      }
    } catch { /* 저장된 값이 없거나 깨짐 */ }
    return null;
  }

  let state = loadState() || defaultState();
  let selId = null;
  let undoStack = [], redoStack = [], pending = null;

  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* 저장 공간 없음 */ } };
  const getSel = () => state.items.find((i) => i.id === selId) || null;

  function snapshot() { pending = JSON.stringify(state); }
  function commit() {
    if (pending && pending !== JSON.stringify(state)) {
      undoStack.push(pending);
      if (undoStack.length > 100) undoStack.shift();
      redoStack = [];
    }
    pending = null;
    save();
    syncUndoButtons();
  }
  function change(fn, popId) {
    snapshot();
    fn();
    commit();
    renderAll(popId);
  }
  function undo() {
    if (!undoStack.length) return;
    redoStack.push(JSON.stringify(state));
    state = JSON.parse(undoStack.pop());
    afterHistory();
  }
  function redo() {
    if (!redoStack.length) return;
    undoStack.push(JSON.stringify(state));
    state = JSON.parse(redoStack.pop());
    afterHistory();
  }
  function afterHistory() {
    if (!getSel()) selId = null;
    save();
    renderAll();
    syncInputs();
    syncUndoButtons();
  }

  /* ---------------- 유틸 ---------------- */

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const n1 = (v) => Math.round(v * 10) / 10;
  function rng(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function svgPoint(clientX, clientY) {
    const p = new DOMPoint(clientX, clientY).matrixTransform(svg.getScreenCTM().inverse());
    return { x: p.x, y: p.y };
  }
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------------- 그리기: 배경 ---------------- */

  function renderBg() {
    const t = BG_THEMES[state.bg];
    const R = rng(7);
    let s = `<defs>
      <linearGradient id="bg-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.top}"/><stop offset="1" stop-color="${t.bottom}"/></linearGradient>
      <radialGradient id="bg-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${t.glow}" stop-opacity=".5"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient>
      <mask id="moon-mask"><rect x="480" y="100" width="100" height="100" fill="#fff"/><circle cx="541" cy="142" r="21" fill="#000"/></mask>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg-grad)"/>
    <ellipse cx="300" cy="430" rx="330" ry="320" fill="url(#bg-glow)"/>`;

    if (t.pattern === 'stars') {
      for (let i = 0; i < 70; i++) {
        s += `<circle cx="${n1(R() * W)}" cy="${n1(R() * 600)}" r="${n1(R() * 1.4 + 0.4)}" fill="#fff" opacity="${(R() * 0.6 + 0.3).toFixed(2)}"/>`;
      }
      for (let i = 0; i < 7; i++) {
        const x = n1(R() * W), y = n1(R() * 520 + 40), k = (R() * 0.6 + 0.6).toFixed(2);
        s += `<path d="M0,-7 L1.6,-1.6 L7,0 L1.6,1.6 L0,7 L-1.6,1.6 L-7,0 L-1.6,-1.6 Z" fill="#fff8dc" opacity=".9" transform="translate(${x} ${y}) scale(${k})"/>`;
      }
      s += '<circle cx="530" cy="150" r="24" fill="#fff6d5" opacity=".95" mask="url(#moon-mask)"/>';
    } else if (t.pattern === 'dots') {
      for (let i = 0; i < 60; i++) {
        s += `<circle cx="${n1(R() * W)}" cy="${n1(R() * 650)}" r="${n1(R() * 2.5 + 1.2)}" fill="#f2c14e" opacity="${(R() * 0.25 + 0.12).toFixed(2)}"/>`;
      }
    } else if (t.pattern === 'flakes') {
      for (let i = 0; i < 34; i++) {
        const x = n1(R() * W), y = n1(R() * 640), k = (R() * 0.8 + 0.5).toFixed(2);
        s += `<path d="M-6,0 H6 M-3,-5.2 L3,5.2 M-3,5.2 L3,-5.2" transform="translate(${x} ${y}) scale(${k})" stroke="#9cc9ea" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>`;
      }
    }
    L.bg.innerHTML = s;
  }

  /* ---------------- 그리기: 트리 ---------------- */

  function tierPath(a, b, hw, cx = 300) {
    const h = b - a, n = 5, w = (2 * hw) / n;
    let d = `M${cx},${a} C${cx - hw * 0.25},${a + h * 0.5} ${cx - hw * 0.7},${b - h * 0.15} ${cx - hw},${b}`;
    for (let i = 0; i < n; i++) {
      const x0 = cx - hw + i * w;
      d += ` Q${n1(x0 + w / 2)},${b + 22} ${n1(x0 + w)},${b}`;
    }
    d += ` C${cx + hw * 0.7},${b - h * 0.15} ${cx + hw * 0.25},${a + h * 0.5} ${cx},${a} Z`;
    return d;
  }

  function snowCap(b, hw, cx = 300) {
    const n = 5, w = (2 * hw) / n;
    let s = '';
    for (let i = 0; i < n; i++) {
      const x0 = n1(cx - hw + i * w), xm = n1(cx - hw + i * w + w / 2), x1 = n1(cx - hw + (i + 1) * w);
      s += `<path d="M${x0},${b} Q${xm},${b + 22} ${x1},${b} Q${xm},${b + 7} ${x0},${b} Z" fill="#fbfdff"/>`;
      if (i % 2 === 0) s += `<circle cx="${n1(xm + 6)}" cy="${b + 12}" r="2.6" fill="#fbfdff"/>`;
    }
    return s;
  }

  function renderTree() {
    const t = TREE_THEMES[state.tree];
    const isSnowBg = state.bg === 'snow';
    const g1 = isSnowBg ? '#e4eff9' : '#f3f8fd';
    const g2 = isSnowBg ? '#d0e2f2' : '#e0ecf8';
    const R = rng(11);
    let s = `<defs>
      <linearGradient id="tree-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.light}"/><stop offset="1" stop-color="${t.dark}"/></linearGradient>
      <linearGradient id="tree-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>
        <stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
      <linearGradient id="trunk-grad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d6e63"/><stop offset=".5" stop-color="#6d4c41"/><stop offset="1" stop-color="#4e342e"/></linearGradient>
    </defs>
    <rect x="279" y="585" width="42" height="90" rx="5" fill="url(#trunk-grad)"/>
    <path d="M0,672 C110,646 210,684 300,668 C395,650 490,688 600,664 L600,800 L0,800 Z" fill="${g1}"/>
    <path d="M0,716 C140,694 290,734 440,708 C510,697 565,706 600,700 L600,800 L0,800 Z" fill="${g2}"/>
    <ellipse cx="300" cy="672" rx="120" ry="9" fill="#000" opacity=".07"/>`;

    for (const [a, b, hw] of TIERS) {
      const d = tierPath(a, b, hw);
      s += `<path d="${d}" fill="url(#tree-grad)"/><path d="${d}" fill="url(#tree-shade)"/>`;
      for (let i = 0; i < 13; i++) {
        const y = a + 40 + R() * (b - a - 50);
        const w = hw * Math.pow((y - a) / (b - a), 1.5) * 0.8;
        const x = 300 + (R() * 2 - 1) * w;
        const dir = R() < 0.5 ? -1 : 1;
        s += `<path d="M${n1(x)},${n1(y)} q${6 * dir},5 ${13 * dir},3" stroke="${t.dark}" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      }
      if (t.snow) s += snowCap(b, hw);
    }
    L.tree.innerHTML = s;
  }

  /* ---------------- 그리기: 글자 ---------------- */

  function renderText() {
    const t = BG_THEMES[state.bg];
    const title = state.title.trim();
    const len = [...title].length;
    const fs = len > 14 ? Math.max(28, Math.round((54 * 14) / len)) : 54;
    let s = '';
    if (title) {
      s += `<text x="300" y="92" text-anchor="middle" font-family="${FONT}" font-style="italic" font-weight="700" font-size="${fs}" fill="${t.title}" filter="url(#title-shadow)">${esc(title)}</text>`;
    }
    const sig = (label, name, x, anchor) => (name.trim()
      ? `<text x="${x}" y="772" text-anchor="${anchor}" font-family="${FONT}" font-size="22" font-style="italic" fill="#8a2433"><tspan font-weight="700">${label}</tspan> ${esc(name.trim())}</text>`
      : '');
    s += sig('To.', state.to, 34, 'start') + sig('From.', state.from, 566, 'end');
    L.text.innerHTML = s;
  }

  /* ---------------- 그리기: 소품 ---------------- */

  const tf = (it) => `translate(${n1(it.x)} ${n1(it.y)}) rotate(${n1(it.r)}) scale(${(it.f ? -1 : 1) * it.s} ${it.s})`;

  function renderDecos(popId) {
    L.deco.innerHTML = state.items.map((it) =>
      `<g class="deco${it.id === selId ? ' selected' : ''}" data-id="${it.id}" transform="${tf(it)}"><g class="inner${it.id === popId ? ' pop' : ''}">${DECO[it.type].svg}</g></g>`
    ).join('');
  }

  function updateItemEl(it) {
    const el = L.deco.querySelector(`[data-id="${it.id}"]`);
    if (el) el.setAttribute('transform', tf(it));
  }

  function renderOverlay() {
    const it = getSel();
    if (!it) { L.overlay.innerHTML = ''; return; }
    const R = DECO[it.type].r * it.s + 6;
    const rad = (it.r * Math.PI) / 180;
    const hx = it.x + Math.sin(rad) * (R + 22), hy = it.y - Math.cos(rad) * (R + 22);
    const ex = it.x + Math.sin(rad) * R, ey = it.y - Math.cos(rad) * R;
    const sx = it.x + R * 0.7071, sy = it.y + R * 0.7071;
    const dx = it.x - R * 0.7071, dy = it.y - R * 0.7071;
    L.overlay.innerHTML = `
      <circle cx="${n1(it.x)}" cy="${n1(it.y)}" r="${n1(R)}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3.5" pointer-events="none"/>
      <circle cx="${n1(it.x)}" cy="${n1(it.y)}" r="${n1(R)}" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="7 5" pointer-events="none"/>
      <line x1="${n1(ex)}" y1="${n1(ey)}" x2="${n1(hx)}" y2="${n1(hy)}" stroke="#fff" stroke-width="1.6" pointer-events="none"/>
      <g class="handle" data-handle="rotate" transform="translate(${n1(hx)} ${n1(hy)})"><title>회전</title>
        <circle r="13" fill="#fff" stroke="#2e7d32" stroke-width="2"/>
        <text text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="700" fill="#2e7d32">↻</text></g>
      <g class="handle" data-handle="scale" transform="translate(${n1(sx)} ${n1(sy)})"><title>크기 조절</title>
        <circle r="13" fill="#fff" stroke="#1565c0" stroke-width="2"/>
        <path d="M-5,5 L5,-5 M0,-5 L5,-5 L5,0 M-5,0 L-5,5 L0,5" stroke="#1565c0" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="handle" data-handle="delete" transform="translate(${n1(dx)} ${n1(dy)})"><title>삭제</title>
        <circle r="13" fill="#e53935" stroke="#fff" stroke-width="2"/>
        <path d="M-4.5,-4.5 L4.5,4.5 M4.5,-4.5 L-4.5,4.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`;
  }

  function renderAll(popId) {
    renderBg();
    renderTree();
    renderText();
    renderDecos(popId);
    renderOverlay();
    syncSwatches();
    syncSelPanel();
    $('#snowfall').classList.toggle('off', !state.snow);
  }

  /* ---------------- 선택 & 편집 ---------------- */

  function select(id) {
    selId = id;
    L.deco.querySelectorAll('.deco').forEach((el) => el.classList.toggle('selected', el.dataset.id === id));
    renderOverlay();
    syncSelPanel();
  }

  function removeSelected() {
    if (!selId) return;
    const id = selId;
    selId = null;
    change(() => { state.items = state.items.filter((i) => i.id !== id); });
  }

  function duplicateSelected() {
    const it = getSel();
    if (!it) return;
    const copy = { ...it, id: uid(), x: clamp(it.x + 22, 0, W), y: clamp(it.y + 22, 0, H) };
    selId = copy.id;
    change(() => state.items.push(copy), copy.id);
  }

  function selAction(act) {
    const it = getSel();
    if (!it) return;
    if (act === 'del') return removeSelected();
    if (act === 'dup') return duplicateSelected();
    change(() => {
      const idx = state.items.indexOf(it);
      if (act === 'front') { state.items.splice(idx, 1); state.items.push(it); }
      if (act === 'back') { state.items.splice(idx, 1); state.items.unshift(it); }
      if (act === 'flip') it.f = !it.f;
    });
  }

  const normDeg = (d) => ((((d + 180) % 360) + 360) % 360) - 180;

  function syncSelPanel() {
    const it = getSel();
    const box = $('#selected-box');
    box.hidden = !it;
    if (!it) return;
    $('#sel-name').textContent = DECO[it.type].name;
    $('#sel-scale').value = Math.round(it.s * 100);
    $('#sel-scale-out').textContent = `${Math.round(it.s * 100)}%`;
    $('#sel-rot').value = Math.round(normDeg(it.r));
    $('#sel-rot-out').textContent = `${Math.round(normDeg(it.r))}°`;
  }

  /* ---------------- 자동 배치 ---------------- */

  function treeHalfWidth(y) {
    let w = 0;
    for (const [a, b, hw] of TIERS) {
      if (y >= a && y <= b) w = Math.max(w, hw * Math.pow((y - a) / (b - a), 1.5));
    }
    return w;
  }

  function candidate(slot) {
    if (slot === 'ground') return { x: 150 + Math.random() * 300, y: 655 + Math.random() * 40 };
    if (slot === 'sky') {
      const left = Math.random() < 0.5;
      return { x: left ? 60 + Math.random() * 70 : 470 + Math.random() * 70, y: 190 + Math.random() * 330 };
    }
    for (let i = 0; i < 200; i++) {
      const y = 210 + Math.random() * 380;
      const hw = treeHalfWidth(y) * 0.85;
      if (hw > 14) return { x: 300 + (Math.random() * 2 - 1) * hw, y };
    }
    return { x: 300, y: 400 };
  }

  function smartSpot(type) {
    const d = DECO[type];
    const s = d.scale || 1;
    if (d.slot === 'top') return { x: TOP_SPOT[0], y: TOP_SPOT[1], s };
    if (d.slot === 'garland') {
      const taken = (g) => state.items.some((it) => DECO[it.type].slot === 'garland' && Math.hypot(it.x - g[0], it.y - g[1]) < 25);
      const g = GARLAND_SPOTS.find((sp) => !taken(sp)) || GARLAND_SPOTS[Math.floor(Math.random() * GARLAND_SPOTS.length)];
      return { x: g[0], y: g[1], s: g[2] };
    }
    const others = state.items.filter((it) => DECO[it.type].slot !== 'garland');
    let best = null, bestScore = -1;
    for (let i = 0; i < 30; i++) {
      const c = candidate(d.slot);
      const score = others.length ? Math.min(...others.map((o) => Math.hypot(o.x - c.x, o.y - c.y))) : 999;
      if (score > bestScore) { best = c; bestScore = score; }
    }
    return { ...best, s };
  }

  function addItem(type, pos) {
    const p = pos || smartSpot(type);
    const it = mk(type, clamp(p.x, 0, W), clamp(p.y, 0, H), p.s || DECO[type].scale || 1);
    selId = it.id;
    change(() => state.items.push(it), it.id);
  }

  function applyPreset(p) {
    const R = rng(p.id.length * 97 + Date.now() % 1000);
    selId = null;
    change(() => {
      state.bg = p.bg;
      state.tree = p.tree;
      const items = [mk(p.top, TOP_SPOT[0], TOP_SPOT[1], DECO[p.top].scale || 1.25)];
      GARLAND_SPOTS.forEach((g, i) => { if (p.garland[i]) items.push(mk(p.garland[i], g[0], g[1], g[2])); });
      ORN_SPOTS.forEach(([x, y], i) => {
        const type = p.ornaments[i % p.ornaments.length];
        const rot = DECO[type].id.startsWith('ball') ? 0 : Math.round((R() * 2 - 1) * 15);
        items.push(mk(type, x + (R() * 2 - 1) * 5, y + (R() * 2 - 1) * 5, (DECO[type].scale || 1) * (0.85 + R() * 0.2), rot));
      });
      GROUND_SPOTS.forEach((g, i) => { if (p.ground[i]) items.push(mk(p.ground[i], g[0], g[1], g[2])); });
      state.items = items;
    });
    syncInputs();
    toast(`'${p.name}' 세트를 적용했어요. 되돌리려면 Ctrl+Z`);
  }

  /* ---------------- 카드 위 드래그 ---------------- */

  let drag = null;

  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const p = svgPoint(e.clientX, e.clientY);
    const handle = e.target.closest('[data-handle]');
    if (handle && getSel()) {
      const kind = handle.dataset.handle;
      if (kind === 'delete') { removeSelected(); return; }
      snapshot();
      drag = { kind };
    } else {
      const g = e.target.closest('.deco');
      if (!g) { select(null); return; }
      select(g.dataset.id);
      const it = getSel();
      snapshot();
      drag = { kind: 'move', ox: p.x - it.x, oy: p.y - it.y };
      svg.classList.add('grabbing');
    }
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const it = getSel();
    if (!it) return;
    const p = svgPoint(e.clientX, e.clientY);
    const d = DECO[it.type];
    if (drag.kind === 'move') {
      it.x = clamp(p.x - drag.ox, 0, W);
      it.y = clamp(p.y - drag.oy, 0, H);
    } else if (drag.kind === 'scale') {
      const dist = Math.hypot(p.x - it.x, p.y - it.y);
      it.s = clamp((dist - 6) / d.r, 0.3, 3);
    } else if (drag.kind === 'rotate') {
      let deg = (Math.atan2(p.x - it.x, -(p.y - it.y)) * 180) / Math.PI;
      if (e.shiftKey) deg = Math.round(deg / 15) * 15;
      else if (Math.abs(deg) < 5) deg = 0;
      it.r = deg;
    }
    updateItemEl(it);
    renderOverlay();
    syncSelPanel();
  });

  function endDrag() {
    if (!drag) return;
    drag = null;
    svg.classList.remove('grabbing');
    commit();
  }
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  svg.addEventListener('wheel', (e) => {
    const it = getSel();
    if (!it) return;
    const g = e.target.closest('.deco, [data-handle]');
    if (!g || (g.dataset.id && g.dataset.id !== it.id)) return;
    e.preventDefault();
    if (!pending) snapshot();
    it.s = clamp(it.s * (e.deltaY < 0 ? 1.07 : 1 / 1.07), 0.3, 3);
    updateItemEl(it);
    renderOverlay();
    syncSelPanel();
    clearTimeout(svg._wheelTimer);
    svg._wheelTimer = setTimeout(commit, 350);
  }, { passive: false });

  /* ---------------- 소품 상자 ---------------- */

  function thumbSvg(d) {
    const vb = d.thumb || `${-d.r - 4} ${-d.r - 4} ${2 * d.r + 8} ${2 * d.r + 8}`;
    return `<svg viewBox="${vb}" aria-hidden="true">${d.svg}</svg>`;
  }

  function buildPalette() {
    const root = $('#palette');
    root.innerHTML = CATEGORIES.map((c) => {
      const items = DECOS.filter((d) => d.cat === c.id);
      return `<section class="cat"><h3>${c.name}</h3><div class="tiles">${items.map((d) =>
        `<button type="button" class="tile" data-type="${d.id}" title="${esc(d.name)}">${thumbSvg(d)}<span>${esc(d.name)}</span></button>`
      ).join('')}</div></section>`;
    }).join('');

    let pd = null;
    const wrap = $('#card-wrap');

    const overCard = (x, y) => {
      const r = svg.getBoundingClientRect();
      return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    };
    const cleanup = () => {
      if (pd && pd.ghost) pd.ghost.remove();
      wrap.classList.remove('drop-ok');
      document.body.classList.remove('dragging-deco');
      pd = null;
    };

    root.addEventListener('pointerdown', (e) => {
      const tile = e.target.closest('.tile');
      if (!tile || e.button !== 0) return;
      pd = { type: tile.dataset.type, x: e.clientX, y: e.clientY, ghost: null };
      if (e.pointerType === 'mouse') e.preventDefault();
    });

    window.addEventListener('pointermove', (e) => {
      if (!pd) return;
      if (!pd.ghost && Math.hypot(e.clientX - pd.x, e.clientY - pd.y) > 6) {
        const d = DECO[pd.type];
        const k = svg.getBoundingClientRect().width / W;
        const size = Math.max(36, 2 * d.r * (d.scale || 1) * k);
        pd.ghost = document.createElement('div');
        pd.ghost.className = 'ghost';
        pd.ghost.style.width = pd.ghost.style.height = `${size}px`;
        pd.ghost.innerHTML = thumbSvg(d);
        document.body.appendChild(pd.ghost);
        document.body.classList.add('dragging-deco');
      }
      if (pd.ghost) {
        pd.ghost.style.left = `${e.clientX}px`;
        pd.ghost.style.top = `${e.clientY}px`;
        wrap.classList.toggle('drop-ok', overCard(e.clientX, e.clientY));
      }
    });

    window.addEventListener('pointerup', (e) => {
      if (!pd) return;
      const { type, ghost } = pd;
      if (ghost) {
        if (overCard(e.clientX, e.clientY)) {
          const p = svgPoint(e.clientX, e.clientY);
          const d = DECO[type];
          const s = d.slot === 'garland' ? 0.85 : d.scale || 1;
          addItem(type, { x: p.x, y: p.y, s });
        }
      } else if (e.target.closest && e.target.closest('.tile')) {
        addItem(type);
      }
      cleanup();
    });
    window.addEventListener('pointercancel', cleanup);

    // 키보드(Enter/Space)로 누른 경우
    root.addEventListener('click', (e) => {
      const tile = e.target.closest('.tile');
      if (tile && e.detail === 0) addItem(tile.dataset.type);
    });
  }

  /* ---------------- 오른쪽 패널 ---------------- */

  function buildSidePanel() {
    $('#presets').innerHTML = PRESETS.map((p) =>
      `<button type="button" class="preset" data-preset="${p.id}">
        <span class="dots">${p.colors.map((c) => `<i style="background:${c}"></i>`).join('')}</span>
        <strong>${esc(p.name)}</strong><small>${esc(p.desc)}</small></button>`
    ).join('');
    $('#presets').addEventListener('click', (e) => {
      const b = e.target.closest('.preset');
      if (b) applyPreset(PRESETS.find((p) => p.id === b.dataset.preset));
    });

    $('#bg-options').innerHTML = Object.entries(BG_THEMES).map(([k, t]) =>
      `<button type="button" class="swatch" data-bg="${k}" title="${t.name}" style="background:linear-gradient(${t.top},${t.bottom})"><span>${t.name}</span></button>`
    ).join('');
    $('#tree-options').innerHTML = Object.entries(TREE_THEMES).map(([k, t]) =>
      `<button type="button" class="swatch tree-sw" data-tree="${k}" title="${t.name}" style="background:linear-gradient(${t.light},${t.dark})"><span>${t.name}</span></button>`
    ).join('');
    $('#bg-options').addEventListener('click', (e) => {
      const b = e.target.closest('[data-bg]');
      if (b && b.dataset.bg !== state.bg) change(() => { state.bg = b.dataset.bg; });
    });
    $('#tree-options').addEventListener('click', (e) => {
      const b = e.target.closest('[data-tree]');
      if (b && b.dataset.tree !== state.tree) change(() => { state.tree = b.dataset.tree; });
    });

    for (const [id, key] of [['#in-title', 'title'], ['#in-to', 'to'], ['#in-from', 'from']]) {
      const el = $(id);
      el.addEventListener('focus', snapshot);
      el.addEventListener('input', () => { state[key] = el.value; renderText(); save(); });
      el.addEventListener('change', commit);
    }
    $('#in-snow').addEventListener('change', (e) => {
      state.snow = e.target.checked;
      $('#snowfall').classList.toggle('off', !state.snow);
      save();
    });

    // 선택한 소품 조절
    const scaleIn = $('#sel-scale'), rotIn = $('#sel-rot');
    for (const el of [scaleIn, rotIn]) {
      el.addEventListener('pointerdown', snapshot);
      el.addEventListener('keydown', () => { if (!pending) snapshot(); });
      el.addEventListener('change', commit);
    }
    scaleIn.addEventListener('input', () => {
      const it = getSel(); if (!it) return;
      it.s = scaleIn.value / 100;
      updateItemEl(it); renderOverlay(); syncSelPanel();
    });
    rotIn.addEventListener('input', () => {
      const it = getSel(); if (!it) return;
      it.r = Number(rotIn.value);
      updateItemEl(it); renderOverlay(); syncSelPanel();
    });
    $('#selected-box').addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]');
      if (b) selAction(b.dataset.act);
    });
  }

  function syncSwatches() {
    document.querySelectorAll('[data-bg]').forEach((b) => b.classList.toggle('active', b.dataset.bg === state.bg));
    document.querySelectorAll('[data-tree]').forEach((b) => b.classList.toggle('active', b.dataset.tree === state.tree));
  }
  function syncInputs() {
    $('#in-title').value = state.title;
    $('#in-to').value = state.to;
    $('#in-from').value = state.from;
    $('#in-snow').checked = state.snow;
  }
  function syncUndoButtons() {
    $('#btn-undo').disabled = !undoStack.length;
    $('#btn-redo').disabled = !redoStack.length;
  }

  /* ---------------- 눈 내리기 ---------------- */

  function buildSnowfall() {
    const box = $('#snowfall');
    let s = '';
    for (let i = 0; i < 45; i++) {
      const size = (Math.random() * 4 + 2).toFixed(1);
      s += `<span style="left:${(Math.random() * 100).toFixed(1)}%;width:${size}px;height:${size}px;` +
        `animation-duration:${(Math.random() * 6 + 6).toFixed(1)}s,${(Math.random() * 2 + 2).toFixed(1)}s;` +
        `animation-delay:-${(Math.random() * 12).toFixed(1)}s,-${(Math.random() * 3).toFixed(1)}s;opacity:${(Math.random() * 0.5 + 0.5).toFixed(2)}"></span>`;
    }
    box.innerHTML = s;
  }

  /* ---------------- 이미지로 내보내기 ---------------- */

  async function exportCanvas(width = 1200) {
    const clone = svg.cloneNode(true);
    clone.querySelector('#overlay').remove();
    clone.setAttribute('width', width);
    clone.setAttribute('height', Math.round((width * H) / W));
    const xml = new XMLSerializer().serializeToString(clone);
    const img = new Image();
    img.decoding = 'sync';
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = () => reject(new Error('카드 이미지를 만들지 못했어요.'));
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    });
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = Math.round((width * H) / W);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas;
  }
  const canvasToBlob = (canvas) => new Promise((res) => canvas.toBlob(res, 'image/png'));

  async function downloadImage(blob) {
    const b = blob || await canvasToBlob(await exportCanvas());
    const url = URL.createObjectURL(b);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'christmas-card.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  async function copyImage(blob) {
    if (!navigator.clipboard || !window.ClipboardItem) return false;
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      return true;
    } catch {
      return false;
    }
  }

  /* ---------------- 메일 ---------------- */

  const EMAIL_RE = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[^\s@<>()[\],;:"]{2,}$/;
  const mailEls = { to: $('#mail-to'), subject: $('#mail-subject'), message: $('#mail-message') };

  function loadMail() {
    try {
      const m = JSON.parse(localStorage.getItem(MAIL_KEY)) || {};
      for (const k of Object.keys(mailEls)) if (typeof m[k] === 'string') mailEls[k].value = m[k];
    } catch { /* 무시 */ }
    updateCount();
  }
  function saveMail() {
    const m = {};
    for (const k of Object.keys(mailEls)) m[k] = mailEls[k].value;
    try { localStorage.setItem(MAIL_KEY, JSON.stringify(m)); } catch { /* 무시 */ }
  }
  function updateCount() {
    $('#msg-count').textContent = `${mailEls.message.value.length} / 800`;
  }

  function parseRecipients() {
    return mailEls.to.value.split(/[,;\s]+/).map((s) => s.trim()).filter(Boolean);
  }
  const subjectText = () => mailEls.subject.value.trim() || mailEls.subject.placeholder;
  function bodyText() {
    const lines = [];
    if (state.to.trim()) lines.push(`To. ${state.to.trim()}`, '');
    lines.push(mailEls.message.value.trim());
    if (state.from.trim()) lines.push('', `From. ${state.from.trim()}`);
    lines.push('', '🎄 트리를 직접 꾸민 크리스마스 카드를 함께 보내요!');
    return lines.join('\n');
  }

  function buildMailUI() {
    $('#msg-templates').innerHTML = MESSAGE_TEMPLATES.map((t, i) =>
      `<button type="button" class="chip" data-tpl="${i}">${esc(t.label)}</button>`).join('');
    $('#msg-templates').addEventListener('click', (e) => {
      const b = e.target.closest('[data-tpl]');
      if (!b) return;
      const text = MESSAGE_TEMPLATES[b.dataset.tpl].text;
      const cur = mailEls.message.value.trim();
      if (cur && cur !== text && !confirm('지금 쓴 메시지를 추천 문구로 바꿀까요?')) return;
      mailEls.message.value = text;
      updateCount();
      saveMail();
    });
    for (const el of Object.values(mailEls)) el.addEventListener('input', () => { updateCount(); saveMail(); });
    loadMail();

    const dlg = $('#preview-dlg');
    const status = $('#dlg-status');
    let cardBlob = null;

    $('#btn-preview').addEventListener('click', async () => {
      const list = parseRecipients();
      if (!list.length) { toast('받는 사람 이메일을 입력해 주세요.'); mailEls.to.focus(); return; }
      const bad = list.find((m) => !EMAIL_RE.test(m));
      if (bad) { toast(`이메일 주소를 확인해 주세요: ${bad}`); mailEls.to.focus(); return; }
      if (!mailEls.message.value.trim()) { toast('메시지를 입력해 주세요. 추천 문구를 눌러도 돼요!'); mailEls.message.focus(); return; }

      select(null);
      try {
        const canvas = await exportCanvas();
        cardBlob = await canvasToBlob(canvas);
        $('#preview-img').src = canvas.toDataURL('image/png');
      } catch (err) {
        toast(err.message);
        return;
      }
      $('#pv-to').textContent = state.to.trim() ? `To. ${state.to.trim()}` : '';
      $('#pv-msg').textContent = mailEls.message.value.trim();
      $('#pv-from').textContent = state.from.trim() ? `From. ${state.from.trim()}` : '';
      $('#pv-meta').innerHTML = `<b>받는 사람</b> ${esc(list.join(', '))}<br><b>제목</b> ${esc(subjectText())}`;
      status.textContent = '';
      status.className = 'dlg-status';
      dlg.showModal();
    });

    $('#btn-copy-img').addEventListener('click', async () => {
      if (!cardBlob) return;
      if (await copyImage(cardBlob)) setStatus('ok', '✅ 카드 이미지를 복사했어요. 메일 본문에 Ctrl+V로 붙여넣으세요.');
      else setStatus('warn', '이 브라우저에서는 복사가 안 돼요. "이미지 저장" 후 첨부해 주세요.');
    });
    $('#btn-save-img').addEventListener('click', async () => {
      if (!cardBlob) return;
      await downloadImage(cardBlob);
      setStatus('ok', '✅ christmas-card.png 를 저장했어요. 메일에 첨부해 주세요.');
    });

    async function prepareImage() {
      if (await copyImage(cardBlob)) {
        return '✅ 카드 이미지가 복사됐어요! 열린 메일 본문에 Ctrl+V로 붙여넣고 보내 주세요.';
      }
      await downloadImage(cardBlob);
      return '✅ 카드 이미지를 저장했어요. 열린 메일에 christmas-card.png 를 첨부해서 보내 주세요.';
    }

    $('#btn-send').addEventListener('click', async () => {
      const msg = await prepareImage();
      const to = parseRecipients().map(encodeURIComponent).join(',');
      const url = `mailto:${to}?subject=${encodeURIComponent(subjectText())}&body=${encodeURIComponent(bodyText())}`;
      window.location.href = url;
      setStatus('ok', msg + ' (메일 앱이 열리지 않으면 "Gmail로 쓰기"를 눌러 보세요)');
    });

    $('#btn-gmail').addEventListener('click', async () => {
      const params = new URLSearchParams({
        view: 'cm', fs: '1', to: parseRecipients().join(','), su: subjectText(), body: bodyText(),
      });
      // 팝업 차단을 피하려고 창을 먼저 연 뒤 이미지를 준비합니다.
      const win = window.open(`https://mail.google.com/mail/?${params}`, '_blank');
      if (win) win.opener = null;
      const msg = await prepareImage();
      if (win) setStatus('ok', msg);
      else setStatus('warn', '팝업이 차단됐어요. 브라우저에서 팝업을 허용한 뒤 다시 눌러 주세요.');
    });

    function setStatus(kind, text) {
      status.textContent = text;
      status.className = `dlg-status ${kind}`;
    }
  }

  /* ---------------- 상단 버튼 & 단축키 ---------------- */

  $('#btn-undo').addEventListener('click', undo);
  $('#btn-redo').addEventListener('click', redo);
  $('#btn-clear').addEventListener('click', () => {
    if (!state.items.length) return;
    selId = null;
    change(() => { state.items = []; });
    toast('모두 지웠어요. 되돌리려면 Ctrl+Z');
  });
  $('#btn-download').addEventListener('click', async () => {
    select(null);
    try {
      await downloadImage();
      toast('카드 이미지를 저장했어요 🎄');
    } catch (err) {
      toast(err.message);
    }
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || $('#preview-dlg').open) return;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    if (mod && k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); return; }
    if (mod && (k === 'y' || (k === 'z' && e.shiftKey))) { e.preventDefault(); redo(); return; }
    const it = getSel();
    if (!it) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); removeSelected(); }
    else if (e.key === 'Escape') select(null);
    else if (mod && k === 'd') { e.preventDefault(); duplicateSelected(); }
    else if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 2;
      change(() => {
        if (e.key === 'ArrowLeft') it.x = clamp(it.x - step, 0, W);
        if (e.key === 'ArrowRight') it.x = clamp(it.x + step, 0, W);
        if (e.key === 'ArrowUp') it.y = clamp(it.y - step, 0, H);
        if (e.key === 'ArrowDown') it.y = clamp(it.y + step, 0, H);
      });
    }
  });

  /* ---------------- 시작 ---------------- */

  L.defs.innerHTML = buildDefs();
  buildPalette();
  buildSidePanel();
  buildMailUI();
  buildSnowfall();
  syncInputs();
  syncUndoButtons();
  renderAll();
})();
