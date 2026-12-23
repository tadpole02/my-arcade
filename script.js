// 포트폴리오 첫 화면(index.html)의 동작: 썸네일 벽돌, 스크롤 등장 효과, 방명록
// 벽돌깨기 썸네일의 벽돌 줄 만들기
const brickColors = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7'];
const bricks = document.getElementById('bricks');
brickColors.forEach(c => {
  for (let i = 0; i < 8; i++) {
    const b = document.createElement('i');
    b.style.background = c;
    if ((c === '#69db7c' && i === 5) || (c === '#4dabf7' && (i === 2 || i === 3))) b.style.visibility = 'hidden';
    bricks.appendChild(b);
  }
});

// ── 스크롤하면 차례로 나타나기 ──
// data-reveal이 붙은 요소가 화면에 들어오면 revealed를 붙여 떠오르게 함
// (스크립트가 안 돌면 reveal-on이 안 붙어서 모든 내용이 그냥 보임)
const STAGGER = 140;   // 같이 나타나는 요소 사이의 간격(ms)
const revealEls = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('reveal-on');
  const io = new IntersectionObserver(entries => {
    // 이번에 함께 화면에 들어온 것들을 페이지 위→아래 순서로 정렬해서 차례로 지연
    const shown = entries
      .filter(entry => entry.isIntersecting)
      .map(entry => entry.target)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1);
    shown.forEach((el, order) => {
      el.style.animationDelay = `${order * STAGGER}ms`;
      el.classList.add('revealed');
      io.unobserve(el);             // 한 번 나타나면 끝
    });
  }, { threshold: 0, rootMargin: '0px 0px -10% 0px' }); // 화면 아래쪽 10%쯤 올라왔을 때 시작
  revealEls.forEach(el => io.observe(el));
}

// ── 방명록 (localStorage 저장) ──
const KEY = 'portfolioGuestbook';
const form = document.getElementById('gb-form');
const nameEl = document.getElementById('gb-name');
const msgEl = document.getElementById('gb-msg');
const listEl = document.getElementById('gb-list');
const countEl = document.getElementById('gb-count');
const lenEl = document.getElementById('gb-len');

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}
function save(entries) { localStorage.setItem(KEY, JSON.stringify(entries)); }

function formatDate(ts) {
  const d = new Date(ts);
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function render() {
  const entries = load();
  countEl.textContent = `${entries.length}개의 글`;
  listEl.innerHTML = '';
  if (entries.length === 0) {
    listEl.innerHTML = '<div class="empty">아직 남겨진 글이 없어요. 첫 번째 방문 소감을 남겨 주세요!</div>';
    return;
  }
  entries.forEach(e => {
    const item = document.createElement('article');
    item.className = 'entry';
    const top = document.createElement('div');
    top.className = 'entry-top';
    const name = document.createElement('span');
    name.className = 'entry-name';
    name.textContent = e.name;           // textContent로 넣어서 HTML이 실행되지 않게
    const date = document.createElement('span');
    date.className = 'entry-date';
    date.textContent = formatDate(e.time);
    const del = document.createElement('button');
    del.className = 'entry-del';
    del.type = 'button';
    del.textContent = '삭제';
    del.addEventListener('click', () => {
      if (!confirm('이 글을 삭제할까요?')) return;
      save(load().filter(x => x.id !== e.id));
      render();
    });
    top.append(name, date, del);
    const msg = document.createElement('p');
    msg.className = 'entry-msg';
    msg.textContent = e.msg;
    item.append(top, msg);
    listEl.appendChild(item);
  });
}

msgEl.addEventListener('input', () => { lenEl.textContent = msgEl.value.length; });

form.addEventListener('submit', ev => {
  ev.preventDefault();
  const name = nameEl.value.trim();
  const msg = msgEl.value.trim();
  if (!name || !msg) return;
  const entries = load();
  entries.unshift({ id: Date.now() + Math.random(), name, msg, time: Date.now() });
  save(entries);
  msgEl.value = '';
  lenEl.textContent = '0';
  render();
});

render();
