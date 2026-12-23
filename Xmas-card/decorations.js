/* 트리 꾸미기 소품 정의
 * 모든 소품은 (0,0)을 중심으로 그려진 SVG 조각입니다.
 * r     : 선택 테두리/겹침 계산에 쓰는 대략적인 반지름
 * slot  : 자동 배치 위치 (top: 꼭대기, tree: 트리 위, garland: 가랜드, ground: 트리 아래, sky: 하늘)
 * scale : 처음 놓일 때의 크기
 */
(function () {
  'use strict';

  const BALL = {
    red:    ['#ff9e94', '#e53935', '#7f0000'],
    gold:   ['#fff3b8', '#f2c14e', '#94680a'],
    blue:   ['#c4e3ff', '#1e88e5', '#0b3570'],
    silver: ['#ffffff', '#d3dce1', '#76868f'],
    pink:   ['#ffd9e8', '#f06292', '#9c1046'],
    purple: ['#ead2f0', '#8e24aa', '#45006b'],
    green:  ['#d2f0d4', '#43a047', '#164f1b'],
  };
  const METAL = {
    gold:   ['#fff6c9', '#e8b93a', '#9c6f0c'],
    silver: ['#ffffff', '#d5dde2', '#7d8b93'],
  };

  function buildDefs() {
    let s = '';
    for (const [k, [a, b, c]] of Object.entries(BALL)) {
      s += `<radialGradient id="rg-${k}" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="${a}"/><stop offset="0.45" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
    }
    for (const [k, [a, b, c]] of Object.entries(METAL)) {
      s += `<linearGradient id="lg-${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="0.5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
    }
    s += '<filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>';
    s += '<filter id="shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="#000" flood-opacity="0.35"/></filter>';
    s += '<filter id="title-shadow" x="-20%" y="-60%" width="140%" height="220%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity="0.4"/></filter>';
    s += '<clipPath id="clip-ball"><circle r="20"/></clipPath>';
    s += '<clipPath id="clip-lolli"><circle cy="-10" r="16"/></clipPath>';
    return s;
  }

  /* ---------- 소품 그림 ---------- */

  const hook = '<rect x="-5" y="-26" width="10" height="7" rx="2" fill="url(#lg-gold)"/><circle cy="-28" r="3.5" fill="none" stroke="#b8902a" stroke-width="1.6"/>';
  const shine = '<ellipse cx="-7" cy="-8" rx="6" ry="3.2" fill="#fff" opacity=".6" transform="rotate(-35 -7 -8)"/>';

  const ball = (c) => `<g filter="url(#shadow)">${hook}<circle r="20" fill="url(#rg-${c})"/>${shine}</g>`;

  const stripedBall = `<g filter="url(#shadow)">${hook}<circle r="20" fill="url(#rg-red)"/>
    <g clip-path="url(#clip-ball)"><path d="M-30,-8 L30,-16 L30,-10 L-30,-2 Z M-30,7 L30,-1 L30,5 L-30,13 Z" fill="#fff" opacity=".92"/>
    <path d="M-30,0 L30,-8 L30,-6 L-30,2 Z" fill="#f2c14e"/></g>${shine}</g>`;

  const heart = `<g filter="url(#shadow)"><path d="M0,-9 L0,-22" stroke="#c9a13a" stroke-width="1.5"/><circle cy="-24" r="3" fill="none" stroke="#c9a13a" stroke-width="1.5"/>
    <path d="M0,17 C-23,3 -21,-16 -9.5,-16 C-4.5,-16 -1,-12.5 0,-9 C1,-12.5 4.5,-16 9.5,-16 C21,-16 23,3 0,17 Z" fill="url(#rg-red)"/>
    <ellipse cx="-9" cy="-8" rx="4.5" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-35 -9 -8)"/></g>`;

  const STAR = 'M0,-30 L7.64,-10.52 L28.53,-9.27 L12.36,4.02 L17.63,24.27 L0,13 L-17.63,24.27 L-12.36,4.02 L-28.53,-9.27 L-7.64,-10.52 Z';
  const star = (metal, glowColor, stroke) => `<g>
    <path d="${STAR}" fill="${glowColor}" opacity=".75" filter="url(#glow)" transform="scale(1.2)" class="halo"/>
    <path d="${STAR}" fill="url(#lg-${metal})" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="${STAR}" fill="#fff" opacity=".45" transform="scale(.42) translate(-2 -3)"/></g>`;

  const bow = (c, d) => `<g filter="url(#shadow)">
    <path d="M-2,2 L-13,24 L-7,21 L-4,27 L3,3 Z" fill="${d}"/><path d="M2,2 L13,24 L7,21 L4,27 L-3,3 Z" fill="${d}"/>
    <path d="M0,0 C-8,-16 -26,-16 -24,-3 C-23,7 -9,5 0,0 Z" fill="${c}"/><path d="M0,0 C8,-16 26,-16 24,-3 C23,7 9,5 0,0 Z" fill="${c}"/>
    <path d="M-5,-3 C-10,-9 -18,-10 -20,-4 M5,-3 C10,-9 18,-10 20,-4" stroke="${d}" stroke-width="1.5" fill="none" opacity=".6"/>
    <ellipse rx="5.5" ry="5" fill="${d}"/></g>`;

  const bulbInner = (col) => `<circle r="15" cy="2" fill="${col}" opacity=".45" filter="url(#glow)" class="halo"/>
    <rect x="-4" y="-17" width="8" height="7" rx="1.5" fill="#3e4a3d"/>
    <path d="M0,-11 C7,-11 8,0 6,7 C4.5,13 -4.5,13 -6,7 C-8,0 -7,-11 0,-11 Z" fill="${col}"/>
    <ellipse cx="-2.5" cy="-3" rx="1.6" ry="4" fill="#fff" opacity=".6"/>`;
  const bulb = (col) => `<g class="twinkle">${bulbInner(col)}</g>`;

  // 포물선(가랜드) 위의 점들
  function arcPoints(n, w, sag, from = 0, to = 1) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = from + (to - from) * (n === 1 ? 0.5 : i / (n - 1));
      pts.push([w * (2 * t - 1), 4 * sag * t * (1 - t)]);
    }
    return pts;
  }
  const ARC_W = 120, ARC_SAG = 45;
  const arcHit = `<path d="M-${ARC_W},0 Q0,${ARC_SAG * 2} ${ARC_W},0" fill="none" stroke="transparent" stroke-width="18"/>`;

  const LIGHT_COLORS = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff80ab'];
  const lights = (() => {
    let s = `<g>${arcHit}<path d="M-${ARC_W},0 Q0,${ARC_SAG * 2} ${ARC_W},0" fill="none" stroke="#1f3d1f" stroke-width="2"/>`;
    arcPoints(9, ARC_W, ARC_SAG, 0.06, 0.94).forEach(([x, y], i) => {
      s += `<g transform="translate(${x.toFixed(1)} ${(y + 9).toFixed(1)}) scale(.72)"><g class="twinkle" style="animation-delay:${(-i * 0.37).toFixed(2)}s">${bulbInner(LIGHT_COLORS[i % LIGHT_COLORS.length])}</g></g>`;
    });
    return s + '</g>';
  })();

  const beads = (c) => {
    let s = `<g>${arcHit}`;
    arcPoints(31, ARC_W, ARC_SAG).forEach(([x, y]) => {
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6" fill="url(#rg-${c})"/>`;
    });
    return s + '</g>';
  };

  const candyCane = `<g filter="url(#shadow)">
    <path d="M6,26 L6,-8 A10,10 0 0 0 -14,-8" fill="none" stroke="#a31515" stroke-width="11" stroke-linecap="round"/>
    <path d="M6,26 L6,-8 A10,10 0 0 0 -14,-8" fill="none" stroke="#fff" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M6,26 L6,-8 A10,10 0 0 0 -14,-8" fill="none" stroke="#e53935" stroke-width="8.5" stroke-dasharray="4 5"/>
    <path d="M4,22 L4,-6" stroke="#fff" stroke-width="1.5" opacity=".5"/></g>`;

  const gingerbread = `<g filter="url(#shadow)"><g fill="#c17a3a">
    <circle cy="-16" r="9.5"/>
    <rect x="-10" y="-9" width="20" height="21" rx="7"/>
    <rect x="-21" y="-7" width="15" height="8.5" rx="4.25" transform="rotate(-15 -13 -3)"/>
    <rect x="6" y="-7" width="15" height="8.5" rx="4.25" transform="rotate(15 13 -3)"/>
    <rect x="-11" y="6" width="9" height="19" rx="4.5" transform="rotate(10 -6 15)"/>
    <rect x="2" y="6" width="9" height="19" rx="4.5" transform="rotate(-10 6 15)"/></g>
    <circle cx="-3.5" cy="-18" r="1.6" fill="#3e2723"/><circle cx="3.5" cy="-18" r="1.6" fill="#3e2723"/>
    <path d="M-4,-13 Q0,-10 4,-13" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <circle cy="-3" r="1.9" fill="#e53935"/><circle cy="3.5" r="1.9" fill="#43a047"/>
    <path d="M-18,-7 L-16,-3 L-14,-7 M14,-7 L16,-3 L18,-7 M-10,21 L-8,23 L-6,21 M6,21 L8,23 L10,21" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  const lollipop = `<g filter="url(#shadow)">
    <rect x="-1.8" y="4" width="3.6" height="26" rx="1.8" fill="#f5f5f5" stroke="#d6d6d6" stroke-width=".6"/>
    <circle cy="-10" r="16" fill="#ff5c8a"/>
    <g clip-path="url(#clip-lolli)"><path d="M0,-10 a3,3 0 0 1 3,3 a6,6 0 0 1 -6,6 a9,9 0 0 1 -9,-9 a12,12 0 0 1 12,-12 a15,15 0 0 1 15,15 a18,18 0 0 1 -18,18" fill="none" stroke="#fff" stroke-width="3.5"/></g>
    <path d="M-10,-19 A12,12 0 0 1 -2,-23" stroke="#fff" stroke-width="2" opacity=".6" fill="none" stroke-linecap="round"/>
    <path d="M0,7 C-6,1 -12,5 -8,10 Z M0,7 C6,1 12,5 8,10 Z" fill="#43a047"/></g>`;

  const gift = (body, lid, rib) => `<g filter="url(#shadow)">
    <rect x="-18" y="-10" width="36" height="28" rx="2" fill="${body}"/>
    <rect x="-18" y="-7" width="36" height="3" fill="#000" opacity=".12"/>
    <rect x="-21" y="-17" width="42" height="10" rx="2" fill="${lid}"/>
    <rect x="-4" y="-17" width="8" height="35" fill="${rib}"/>
    <path d="M0,-17 C-6,-30 -20,-28 -15,-20 C-12,-16 -6,-17 0,-17 Z M0,-17 C6,-30 20,-28 15,-20 C12,-16 6,-17 0,-17 Z" fill="${rib}"/>
    <circle cy="-17" r="3.5" fill="${rib}"/></g>`;

  const bell = `<g filter="url(#shadow)">
    <path d="M-17,12 C-17,-2 -13,-17 0,-17 C13,-17 17,-2 17,12 L21,16 L-21,16 Z" fill="url(#lg-gold)" stroke="#a87b12" stroke-width="1"/>
    <circle cy="19" r="4.5" fill="#a87b12"/>
    <path d="M-8,-10 C-11,-4 -12,4 -12,10" stroke="#fff" stroke-width="2.5" opacity=".5" fill="none" stroke-linecap="round"/>
    <path d="M0,-18 C-5,-27 -15,-26 -12,-19 C-10,-15 -5,-17 0,-18 Z M0,-18 C5,-27 15,-26 12,-19 C10,-15 5,-17 0,-18 Z" fill="#d32f2f"/>
    <circle cy="-18" r="3" fill="#a31515"/></g>`;

  const stocking = `<g filter="url(#shadow)">
    <path d="M-9,-16 L11,-16 L11,6 C11,17 4,23 -6,23 L-15,23 C-24,23 -25,10 -16,8 L-9,5 Z" fill="#d32f2f"/>
    <path d="M-15,23 C-24,23 -25,10 -16,8 L-12,7 C-16,12 -15,19 -9,23 Z" fill="#2e7d32"/>
    <rect x="-9" y="-5" width="20" height="4" fill="#fff" opacity=".9"/>
    <rect x="-12" y="-27" width="26" height="12" rx="5" fill="#fafafa"/>
    <path d="M12,-25 C18,-31 21,-24 14,-21" stroke="#fafafa" stroke-width="2.5" fill="none"/></g>`;

  const pinecone = (() => {
    let rows = '';
    for (let y = -12; y <= 16; y += 7) {
      const w = (13 * Math.sqrt(Math.max(0, 1 - ((y - 2) / 20) ** 2)) * 0.95).toFixed(1);
      rows += `<path d="M-${w},${y} Q-${(w / 2).toFixed(1)},${y + 6} 0,${y} Q${(w / 2).toFixed(1)},${y + 6} ${w},${y}" fill="none" stroke="#4e2c10" stroke-width="1.6"/>`;
    }
    return `<g filter="url(#shadow)">
      <path d="M-5,-18 C-10,-25 -16,-25 -20,-23 M5,-18 C10,-25 16,-26 21,-23 M0,-18 L0,-27" stroke="#2e7d32" stroke-width="3" stroke-linecap="round" fill="none"/>
      <ellipse cy="2" rx="13" ry="20" fill="#7b4a22"/>${rows}
      <ellipse cx="-5" cy="-6" rx="2.5" ry="7" fill="#fff" opacity=".15"/></g>`;
  })();

  const LEAF = 'M0,0 L-5,-5 L-9,-3 L-12,-9 L-16,-6 L-22,-10 L-21,-3 L-26,0 L-20,3 L-17,8 L-12,5 L-7,8 Z';
  const holly = `<g filter="url(#shadow)">
    <g transform="rotate(-12)"><path d="${LEAF}" fill="#2e7d32"/><path d="M-1,0 L-21,-1" stroke="#1b5e20" stroke-width="1.2"/></g>
    <g transform="scale(-1 1) rotate(-12)"><path d="${LEAF}" fill="#388e3c"/><path d="M-1,0 L-21,-1" stroke="#1b5e20" stroke-width="1.2"/></g>
    <circle cx="-4.5" cy="2" r="5" fill="url(#rg-red)"/><circle cx="4.5" cy="2" r="5" fill="url(#rg-red)"/><circle cy="-5" r="5" fill="url(#rg-red)"/></g>`;

  const FLAKE = 'M0,-20 L0,20 M-6,-16 L0,-11 L6,-16 M-6,16 L0,11 L6,16';
  const snowflake = `<g>
    <g stroke="#7fb3e0" stroke-width="5.5" stroke-linecap="round" fill="none" opacity=".55"><path d="${FLAKE}"/><path d="${FLAKE}" transform="rotate(60)"/><path d="${FLAKE}" transform="rotate(120)"/></g>
    <g stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${FLAKE}"/><path d="${FLAKE}" transform="rotate(60)"/><path d="${FLAKE}" transform="rotate(120)"/></g>
    <circle r="3" fill="#fff"/></g>`;

  const candle = `<g>
    <ellipse cy="-27" rx="8" ry="12" fill="#ffd54f" opacity=".65" filter="url(#glow)" class="halo"/>
    <path d="M0,-37 C5,-29 5,-23 0,-19 C-5,-23 -5,-29 0,-37 Z" fill="#ffb300"/>
    <path d="M0,-31 C2,-27 2,-24 0,-21 C-2,-24 -2,-27 0,-31 Z" fill="#fff8e1"/>
    <line y1="-19" y2="-14" stroke="#333" stroke-width="1.5"/>
    <g filter="url(#shadow)"><rect x="-9" y="-14" width="18" height="36" rx="3" fill="#e53935"/>
    <path d="M-9,-10 C-9,-14 9,-14 9,-10 L9,-5 C7,-5 7,1 5,1 C3,1 3,-5 1,-5 L-3,-5 C-4,-5 -4,-1 -5.5,-1 C-7,-1 -7,-5 -9,-5 Z" fill="#ff7a6e"/>
    <rect x="-6" y="-8" width="3" height="27" fill="#fff" opacity=".28"/>
    <ellipse cx="-8" cy="22" rx="8" ry="3.5" fill="#2e7d32" transform="rotate(-15 -8 22)"/>
    <ellipse cx="8" cy="22" rx="8" ry="3.5" fill="#2e7d32" transform="rotate(15 8 22)"/>
    <circle cy="21" r="3.2" fill="#c62828"/></g></g>`;

  const mitten = `<g filter="url(#shadow)"><g transform="rotate(-12)">
    <ellipse cx="-11" cy="-2" rx="5.5" ry="9" transform="rotate(-35 -11 -2)" fill="#c62828"/>
    <rect x="-10" y="-20" width="22" height="30" rx="11" fill="#c62828"/>
    <path d="M-7,-6 L-3,-2 L1,-6 L5,-2 L9,-6" stroke="#fff" stroke-width="1.6" fill="none" stroke-linejoin="round"/>
    <circle cx="1" cy="-13" r="1.7" fill="#fff"/><circle cx="-4" cy="-12" r="1.2" fill="#fff"/><circle cx="6" cy="-12" r="1.2" fill="#fff"/>
    <rect x="-12" y="8" width="26" height="10" rx="4" fill="#fafafa"/></g></g>`;

  const santaHat = `<g filter="url(#shadow)">
    <path d="M-20,10 C-18,-8 -6,-22 12,-20 C18,-19 23,-12 24,-4 C18,-9 12,-8 8,-5 C14,0 17,5 20,10 Z" fill="#d32f2f"/>
    <path d="M-12,4 C-8,-8 2,-15 12,-16" stroke="#fff" stroke-width="2" opacity=".25" fill="none"/>
    <rect x="-25" y="6" width="50" height="12" rx="6" fill="#fafafa"/>
    <circle cx="24" cy="-4" r="6.5" fill="#fafafa"/></g>`;

  const snowman = `<g filter="url(#shadow)">
    <path d="M-16,8 L-30,-3 M-25,1 L-30,6 M16,8 L30,-3 M25,1 L30,6" stroke="#6d4c41" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <circle cy="16" r="19" fill="#fdfdfd" stroke="#cfd8dc" stroke-width="1"/>
    <circle cy="-12" r="13" fill="#fdfdfd" stroke="#cfd8dc" stroke-width="1"/>
    <rect x="-10" y="-38" width="20" height="16" rx="2" fill="#263238"/>
    <rect x="-10" y="-29" width="20" height="3.5" fill="#c62828"/>
    <rect x="-15" y="-25" width="30" height="4.5" rx="2" fill="#263238"/>
    <circle cx="-4.5" cy="-14" r="1.8" fill="#263238"/><circle cx="4.5" cy="-14" r="1.8" fill="#263238"/>
    <path d="M0,-11 L11,-9 L0,-8 Z" fill="#ff8f00"/>
    <circle cx="-8" cy="-8" r="2.2" fill="#ff8a80" opacity=".5"/><circle cx="8" cy="-8" r="2.2" fill="#ff8a80" opacity=".5"/>
    <path d="M-12,-2 Q0,4 12,-2 L12,2 Q0,8 -12,2 Z" fill="#c62828"/>
    <path d="M5,2 L10,15 L4,15 L1,3 Z" fill="#a31515"/>
    <circle cy="12" r="2" fill="#263238"/><circle cy="20" r="2" fill="#263238"/><circle cy="28" r="2" fill="#263238"/></g>`;

  const ANTLER = 'M-7,-13 C-12,-22 -15,-28 -13,-36 M-12,-24 C-17,-26 -21,-30 -22,-35 M-14,-31 C-11,-34 -9,-38 -9,-42';
  const reindeer = `<g filter="url(#shadow)">
    <path d="${ANTLER}" stroke="#6d4c41" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <path d="${ANTLER}" stroke="#6d4c41" stroke-width="3.5" stroke-linecap="round" fill="none" transform="scale(-1 1)"/>
    <ellipse cx="-15" cy="-9" rx="8" ry="4" transform="rotate(-25 -15 -9)" fill="#8d6e63"/>
    <ellipse cx="15" cy="-9" rx="8" ry="4" transform="rotate(25 15 -9)" fill="#8d6e63"/>
    <ellipse rx="13" ry="16" fill="#a1785c"/>
    <ellipse cy="9" rx="10" ry="8" fill="#e8d5c4"/>
    <circle cx="-5" cy="-4" r="2.3" fill="#2b1b12"/><circle cx="5" cy="-4" r="2.3" fill="#2b1b12"/>
    <circle cx="-4.3" cy="-4.8" r=".8" fill="#fff"/><circle cx="5.7" cy="-4.8" r=".8" fill="#fff"/>
    <circle cx="-9" cy="4" r="2.5" fill="#ff8a80" opacity=".6"/><circle cx="9" cy="4" r="2.5" fill="#ff8a80" opacity=".6"/>
    <circle cy="5" r="8" fill="#ff5252" opacity=".55" filter="url(#glow)" class="halo"/>
    <circle cy="5" r="5" fill="url(#rg-red)"/>
    <path d="M-4,12.5 Q0,15.5 4,12.5" stroke="#5d4037" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`;

  const word = (txt) => `<g><rect x="-44" y="-20" width="88" height="40" fill="transparent"/>
    <text text-anchor="middle" dominant-baseline="central" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="700" font-size="30"
      fill="url(#lg-gold)" stroke="#7a5c10" stroke-width=".7" filter="url(#shadow)">${txt}</text></g>`;

  /* ---------- 카테고리 & 목록 ---------- */

  const CATEGORIES = [
    { id: 'top',      name: '⭐ 트리 꼭대기' },
    { id: 'ornament', name: '🔴 오너먼트 볼' },
    { id: 'light',    name: '💡 조명 & 가랜드' },
    { id: 'sweet',    name: '🍭 달콤한 간식' },
    { id: 'item',     name: '🎁 크리스마스 소품' },
    { id: 'friend',   name: '⛄ 겨울 친구들' },
    { id: 'text',     name: '✍️ 글자 스티커' },
  ];

  const DECOS = [
    { id: 'star-gold',   cat: 'top', name: '금빛 별',     r: 34, slot: 'top', scale: 1.25, svg: star('gold', '#ffe08a', '#b8860b') },
    { id: 'star-silver', cat: 'top', name: '은빛 별',     r: 34, slot: 'top', scale: 1.25, svg: star('silver', '#e3f2fd', '#8a9aa3') },
    { id: 'topper-bow',  cat: 'top', name: '큰 리본',     r: 28, slot: 'top', scale: 1.5,  svg: bow('#e53935', '#a31515') },

    { id: 'ball-red',     cat: 'ornament', name: '레드 볼',   r: 27, slot: 'tree', svg: ball('red') },
    { id: 'ball-gold',    cat: 'ornament', name: '골드 볼',   r: 27, slot: 'tree', svg: ball('gold') },
    { id: 'ball-blue',    cat: 'ornament', name: '블루 볼',   r: 27, slot: 'tree', svg: ball('blue') },
    { id: 'ball-silver',  cat: 'ornament', name: '실버 볼',   r: 27, slot: 'tree', svg: ball('silver') },
    { id: 'ball-pink',    cat: 'ornament', name: '핑크 볼',   r: 27, slot: 'tree', svg: ball('pink') },
    { id: 'ball-purple',  cat: 'ornament', name: '퍼플 볼',   r: 27, slot: 'tree', svg: ball('purple') },
    { id: 'ball-green',   cat: 'ornament', name: '그린 볼',   r: 27, slot: 'tree', svg: ball('green') },
    { id: 'ball-striped', cat: 'ornament', name: '줄무늬 볼', r: 27, slot: 'tree', svg: stripedBall },
    { id: 'heart',        cat: 'ornament', name: '하트',      r: 25, slot: 'tree', svg: heart },

    { id: 'bulb-red',     cat: 'light', name: '빨간 전구', r: 18, slot: 'tree', svg: bulb('#ff5252') },
    { id: 'bulb-yellow',  cat: 'light', name: '노란 전구', r: 18, slot: 'tree', svg: bulb('#ffd740') },
    { id: 'bulb-blue',    cat: 'light', name: '파란 전구', r: 18, slot: 'tree', svg: bulb('#40c4ff') },
    { id: 'bulb-green',   cat: 'light', name: '초록 전구', r: 18, slot: 'tree', svg: bulb('#69f0ae') },
    { id: 'bulb-pink',    cat: 'light', name: '분홍 전구', r: 18, slot: 'tree', svg: bulb('#ff80ab') },
    { id: 'lights',       cat: 'light', name: '전구 줄',     r: 124, slot: 'garland', thumb: '-124 -16 248 96', svg: lights },
    { id: 'beads-gold',   cat: 'light', name: '골드 가랜드', r: 124, slot: 'garland', thumb: '-124 -16 248 96', svg: beads('gold') },
    { id: 'beads-silver', cat: 'light', name: '실버 가랜드', r: 124, slot: 'garland', thumb: '-124 -16 248 96', svg: beads('silver') },
    { id: 'beads-red',    cat: 'light', name: '레드 가랜드', r: 124, slot: 'garland', thumb: '-124 -16 248 96', svg: beads('red') },

    { id: 'candy-cane',  cat: 'sweet', name: '캔디케인',     r: 28, slot: 'tree', svg: candyCane },
    { id: 'gingerbread', cat: 'sweet', name: '진저브레드맨', r: 27, slot: 'tree', svg: gingerbread },
    { id: 'lollipop',    cat: 'sweet', name: '막대사탕',     r: 28, slot: 'tree', svg: lollipop },

    { id: 'gift-red',   cat: 'item', name: '빨간 선물',   r: 27, slot: 'ground', scale: 1.1, svg: gift('#e53935', '#c62828', '#f2c14e') },
    { id: 'gift-green', cat: 'item', name: '초록 선물',   r: 27, slot: 'ground', scale: 1.1, svg: gift('#43a047', '#2e7d32', '#e53935') },
    { id: 'gift-blue',  cat: 'item', name: '파란 선물',   r: 27, slot: 'ground', scale: 1.1, svg: gift('#1e88e5', '#1565c0', '#f5f5f5') },
    { id: 'bell',       cat: 'item', name: '황금 종',     r: 26, slot: 'tree', svg: bell },
    { id: 'bow-red',    cat: 'item', name: '빨간 리본',   r: 27, slot: 'tree', svg: bow('#e53935', '#a31515') },
    { id: 'bow-gold',   cat: 'item', name: '금색 리본',   r: 27, slot: 'tree', svg: bow('#f2c14e', '#a87b12') },
    { id: 'stocking',   cat: 'item', name: '양말',        r: 28, slot: 'tree', svg: stocking },
    { id: 'pinecone',   cat: 'item', name: '솔방울',      r: 25, slot: 'tree', svg: pinecone },
    { id: 'holly',      cat: 'item', name: '호랑가시나무', r: 27, slot: 'tree', svg: holly },
    { id: 'snowflake',  cat: 'item', name: '눈송이',      r: 23, slot: 'tree', svg: snowflake },
    { id: 'candle',     cat: 'item', name: '촛불',        r: 32, slot: 'ground', svg: candle },
    { id: 'mitten',     cat: 'item', name: '털장갑',      r: 24, slot: 'tree', svg: mitten },
    { id: 'santa-hat',  cat: 'item', name: '산타 모자',   r: 27, slot: 'tree', svg: santaHat },

    { id: 'snowman',  cat: 'friend', name: '눈사람', r: 40, slot: 'ground', scale: 1, svg: snowman },
    { id: 'reindeer', cat: 'friend', name: '루돌프', r: 40, slot: 'ground', scale: 1, svg: reindeer },

    { id: 'text-joy',   cat: 'text', name: 'Joy',   r: 44, slot: 'sky', svg: word('Joy') },
    { id: 'text-noel',  cat: 'text', name: 'Noel',  r: 44, slot: 'sky', svg: word('Noel') },
    { id: 'text-peace', cat: 'text', name: 'Peace', r: 48, slot: 'sky', svg: word('Peace') },
  ];

  // 가랜드를 제외한 모든 소품에 투명한 클릭 영역을 깔아 얇은 소품도 잡기 쉽게 합니다.
  for (const d of DECOS) {
    if (d.slot !== 'garland') d.svg = `<circle r="${Math.round(d.r * 0.85)}" fill="transparent"/>` + d.svg;
  }

  window.XMAS = { buildDefs, CATEGORIES, DECOS };
})();
