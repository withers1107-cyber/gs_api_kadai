// 羽化したときに表示する仲間の種類と、見た目・説明文をまとめた設定です。
const BUTTERFLY_TYPES = {
  comic: { name: 'コミックアゲハ', main: '#ff9800', sub: '#fff3e0', stroke: '#e65100', desc: '漫画やコミックを好んで食べた証' },
  mystery: { name: 'ミステリーモルフォ', main: '#1e88e5', sub: '#e3f2fd', stroke: '#0d47a1', desc: '小説や謎解きの物語を吸収した証' },
  wisdom: { name: '知恵のオオムラサキ', main: '#8e24aa', sub: '#f3e5f5', stroke: '#4a148c', desc: '知識や学びの本を深く味わった証' },
  natural: { name: 'ナチュラルフローラ', main: '#ec407a', sub: '#fce4ec', stroke: '#880e4f', desc: '幅広いジャンルの本を楽しんだ証' },
  fairy: { name: '本の妖精', main: '#ab83e8', sub: '#fff4b8', stroke: '#7044b5', desc: '物語や絵本、ファンタジーの世界を楽しんだ証' },
  science: { name: '星空サイエンス', main: '#26a69a', sub: '#e0f2f1', stroke: '#00695c', desc: '科学や自然のふしぎを探究した証' },
  history: { name: '時渡りクロアゲハ', main: '#795548', sub: '#efebe9', stroke: '#3e2723', desc: '歴史や文化の本を旅した証' },
  poetry: { name: 'ことのはシジミ', main: '#ec6b9a', sub: '#fce4ec', stroke: '#ad1457', desc: '詩やことばの美しさを味わった証' }
};

// 種類のキーを受け取り、そのチョウのイラスト（SVG）を作ります。
function getButterflySVG(key) {
  const t = BUTTERFLY_TYPES[key] || BUTTERFLY_TYPES.natural;
  if (key === 'fairy') {
    return `<svg viewBox="0 0 120 120" width="100%" height="100%">
      <path d="M52 58 C28 25,5 34,22 57 C8 68,26 91,53 73 Z" fill="${t.main}" fill-opacity=".8" stroke="${t.stroke}" stroke-width="2"/>
      <path d="M68 58 C92 25,115 34,98 57 C112 68,94 91,67 73 Z" fill="${t.main}" fill-opacity=".8" stroke="${t.stroke}" stroke-width="2"/>
      <circle cx="60" cy="64" r="17" fill="#ffe0bd" stroke="${t.stroke}" stroke-width="2"/><path d="M48 55 Q60 37 72 55" fill="${t.sub}" stroke="${t.stroke}" stroke-width="2"/>
      <circle cx="54" cy="64" r="1.8" fill="#4e342e"/><circle cx="66" cy="64" r="1.8" fill="#4e342e"/><path d="M56 72 Q60 75 64 72" fill="none" stroke="#ad6478" stroke-width="1.5"/>
      <path d="M60 81 L60 103 M54 91 L60 96 L66 91" fill="none" stroke="${t.stroke}" stroke-width="3" stroke-linecap="round"/>
      <path d="M21 20 L23 26 L29 28 L23 30 L21 36 L19 30 L13 28 L19 26 Z M98 14 L100 19 L105 21 L100 23 L98 28 L96 23 L91 21 L96 19 Z" fill="${t.sub}" stroke="${t.stroke}" stroke-width="1"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 120 120" width="100%" height="100%">
    <path d="M58 60 C25 20,10 45,30 65 C12 75,25 105,58 75 Z" fill="${t.main}" stroke="${t.stroke}" stroke-width="2"/>
    <circle cx="34" cy="48" r="6" fill="${t.sub}"/><circle cx="36" cy="80" r="4" fill="${t.sub}"/>
    <path d="M62 60 C95 20,110 45,90 65 C108 75,95 105,62 75 Z" fill="${t.main}" stroke="${t.stroke}" stroke-width="2"/>
    <circle cx="86" cy="48" r="6" fill="${t.sub}"/><circle cx="84" cy="80" r="4" fill="${t.sub}"/>
    <rect x="56" y="42" width="8" height="44" rx="4" fill="#4e342e"/>
    <path d="M58 43 Q50 28 44 30 M62 43 Q70 28 76 30" fill="none" stroke="#4e342e" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
}

// 卵・芋虫・サナギの各成長段階で表示するイラストです。
const STAGE_SVGS = {
  egg: `<svg viewBox="0 0 120 120" width="100%" height="100%"><ellipse cx="60" cy="95" rx="45" ry="12" fill="#81c784"/><path d="M60 25 C80 25,90 55,90 75 C90 92,76 100,60 100 C44 100,30 92,30 75 C30 55,40 25,60 25 Z" fill="#fff9c4" stroke="#fbc02d" stroke-width="3"/><circle cx="50" cy="60" r="5" fill="#fff176"/><circle cx="70" cy="72" r="7" fill="#fff176"/></svg>`,
  caterpillar: `<svg viewBox="0 0 120 120" width="100%" height="100%"><ellipse cx="60" cy="95" rx="50" ry="10" fill="#81c784"/><circle cx="88" cy="76" r="12" fill="#8bc34a"/><circle cx="72" cy="74" r="14" fill="#9ccc65"/><circle cx="54" cy="74" r="15" fill="#8bc34a"/><circle cx="36" cy="68" r="18" fill="#aed581"/><path d="M30 52 Q24 38 18 42 M40 51 Q40 36 46 38" fill="none" stroke="#558b2f" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="66" r="2.5" fill="#333"/><circle cx="42" cy="66" r="2.5" fill="#333"/></svg>`,
  pupa: `<svg viewBox="0 0 120 120" width="100%" height="100%"><path d="M20 20 Q60 25 100 15" fill="none" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/><line x1="60" y1="22" x2="60" y2="35" stroke="#a1887f" stroke-width="2"/><path d="M60 32 C78 32,82 55,76 80 C72 95,65 105,60 105 C55 105,48 95,44 80 C38 55,42 32,60 32 Z" fill="#a5d6a7" stroke="#4caf50" stroke-width="3"/><circle cx="52" cy="61" r="3" fill="#333"/><circle cx="68" cy="61" r="3" fill="#333"/><circle cx="53" cy="60" r="1" fill="#fff"/><circle cx="69" cy="60" r="1" fill="#fff"/></svg>`
};

const STAGE_LINES = {
  egg: ['どんな本に会えるかな？', 'もうすぐ生まれるよ！', '本の世界を夢で見てるよ…', '読書の準備はばっちり！'],
  caterpillar: ['この本、おいしい！', 'もぐもぐ…知識が増えてきた！', '次の本も楽しみだな♪', 'あと少しで大きくなれそう！'],
  pupa: ['羽ができてきたよ…！', 'もうすぐ会えるからね。', 'どんなチョウになれるかな？', '中で変身中…そっと見守ってね！'],
  butterfly: ['本の世界って広いね！', '次はどんな物語を読もう？', '読書ってわくわくするね♪', 'きみの読んだ本、聞かせて！']
};
let lastSpeech = '';

function showRandomSpeech() {
  const count = state.currentBooks.length;
  const stage = count === 0 ? 'egg' : count === 1 ? 'caterpillar' : count === 2 ? 'pupa' : 'butterfly';
  const lines = STAGE_LINES[stage].filter(line => line !== lastSpeech);
  lastSpeech = lines[Math.floor(Math.random() * lines.length)];
  document.getElementById('speech-bubble').textContent = lastSpeech;
}

// 同じ検索を繰り返してAPIに負荷をかけないため、検索結果を一時保存します。
const NDL_SEARCH_CACHE = new Map();
// 二重検索の防止と、429（アクセス制限）を受けた後の待ち時間を管理します。
let searchInProgress = false;
let ndlBlockedUntil = 0;

// 育成状況をブラウザに保存し、次回アクセス時にも続きから遊べるようにします。
let state = JSON.parse(localStorage.getItem('bookworm_state')) || {
  totalPages: 0,
  totalBooks: 0,
  currentBooks: [],
  evolvedType: null,
  zukan: [],
  readingHistory: []
};
// 旧データには冊数がないため、以前の1冊あたり180ptの記録から移行します。
if (typeof state.totalBooks !== 'number') {
  state.totalBooks = Math.round((state.totalPages || 0) / 180);
  saveState();
}
if (!Array.isArray(state.readingHistory)) state.readingHistory = [];

function saveState() {
  // 現在の状態をJSONに変換してlocalStorageへ保存します。
  localStorage.setItem('bookworm_state', JSON.stringify(state));
}

// 食べた本のタイトルや分類を見て、羽化するチョウの種類を決めます。
function judgeButterflyType(books) {
  const scores = { comic: 0, mystery: 0, wisdom: 0, natural: 0.5, fairy: 0, science: 0, history: 0, poetry: 0 };
  books.forEach(b => {
    const text = (b.title + ' ' + b.category).toLowerCase();
    if (/巻|コミック|漫画|マンガ|comics|ジャンプ|マガジン|サンデー/.test(text)) scores.comic += 2;
    if (/殺人|事件|推理|謎|探偵|小説|物語|ミステリ|fiction/.test(text)) scores.mystery += 2;
    if (/ビジネス|仕事|経済|入門|思考|術|戦略|business/.test(text)) scores.wisdom += 2;
    if (/絵本|童話|ファンタジー|妖精|魔法|おとぎ話|fairy|fantasy/.test(text)) scores.fairy += 3;
    if (/科学|自然|宇宙|生物|実験|science|nature/.test(text)) scores.science += 2;
    if (/歴史|戦国|時代|文化|history/.test(text)) scores.history += 2;
    if (/詩集|俳句|短歌|詩歌|poetry/.test(text)) scores.poetry += 2;
  });
  return Object.keys(scores).reduce((a, b) => (scores[a] > scores[b] ? a : b));
}

// 保存されている育成状態に合わせて、ステージや進行表示を更新します。
function updateDisplay() {
  document.getElementById('total-exp').textContent = `累計読書冊数: ${state.totalBooks}冊`;
  const statusEl = document.getElementById('status-text');
  const visualEl = document.getElementById('bug-visual');
  const descEl = document.getElementById('stage-desc');
  const nextActionEl = document.getElementById('next-action');
  const count = state.currentBooks.length;
  showRandomSpeech();

  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i < count));
  nextActionEl.innerHTML = '';

  if (count === 0) {
    statusEl.textContent = '第1段階：読書たまご';
    visualEl.innerHTML = STAGE_SVGS.egg;
    descEl.textContent = '本を1冊食べさせると孵化します';
  } else if (count === 1) {
    statusEl.textContent = '第2段階：はらぺこ芋虫';
    visualEl.innerHTML = STAGE_SVGS.caterpillar;
    descEl.textContent = 'モグモグ成長中！あと2冊で羽化';
  } else if (count === 2) {
    statusEl.textContent = '第3段階：知識のサナギ';
    visualEl.innerHTML = STAGE_SVGS.pupa;
    descEl.textContent = '羽化の準備中…あと1冊でチョウチョに！';
  } else {
    const bData = BUTTERFLY_TYPES[state.evolvedType];
    statusEl.textContent = `羽化完了：${bData.name}`;
    visualEl.innerHTML = getButterflySVG(state.evolvedType);
    descEl.textContent = bData.desc;

    const btn = document.createElement('button');
    btn.className = 'next-btn';
    btn.textContent = '新しい卵を育てる';
    btn.onclick = () => {
      state.currentBooks = [];
      state.evolvedType = null;
      saveState();
      updateDisplay();
    };
    nextActionEl.appendChild(btn);
  }
  renderZukan();
  renderReadingHistory();
}

// XMLの名前空間（dc:title等）が付いていても、項目名で文字列を取得します。
function getXmlText(item, localName) {
  const node = Array.from(item.getElementsByTagName('*'))
    .find(el => el.localName === localName);
  return node?.textContent?.trim() || '';
}

// 全角・半角や空白、記号の違いをならして、タイトル比較しやすくします。
function normalizeBookText(value) {
  return value.normalize('NFKC').toLocaleLowerCase('ja').replace(/[\s　・：:、。,.!?！？「」『』（）()［］\[\]【】]/g, '');
}

// 検索語とタイトルの一致度を点数化し、より近い候補を上に並べます。
function scoreBookTitle(title, query) {
  const normalizedTitle = normalizeBookText(title);
  const normalizedQuery = normalizeBookText(query);
  if (!normalizedTitle || !normalizedQuery) return 0;
  if (normalizedTitle === normalizedQuery) return 100;
  if (normalizedTitle.startsWith(normalizedQuery)) return 80;
  if (normalizedTitle.includes(normalizedQuery)) return 60;
  const terms = query.trim().split(/[\s　]+/).map(normalizeBookText).filter(Boolean);
  if (terms.length > 1) {
    const matched = terms.filter(term => normalizedTitle.includes(term)).length;
    return Math.round(40 * matched / terms.length);
  }
  return 0;
}

// NDLサーチのOpenSearch APIを呼び出し、RSS(XML)を本のデータに変換します。
async function searchNdl(query, isIsbn) {
  const url = new URL('https://ndlsearch.ndl.go.jp/api/opensearch');
  url.searchParams.set(isIsbn ? 'isbn' : 'title', query);
  // 先に多めに取得し、入力したタイトルに近い候補をクライアント側で上位表示する。
  url.searchParams.set('cnt', '30');

  const cacheKey = url.toString();
  if (NDL_SEARCH_CACHE.has(cacheKey)) return NDL_SEARCH_CACHE.get(cacheKey);
  if (Date.now() < ndlBlockedUntil) {
    const seconds = Math.ceil((ndlBlockedUntil - Date.now()) / 1000);
    throw new Error(`NDLサーチがアクセスを制限中です。${seconds}秒ほど待ってから再検索してください。`);
  }
  const res = await fetch(url);
  if (res.status === 429) {
    const retryAfter = Number(res.headers.get('Retry-After'));
    const waitSeconds = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : 60;
    ndlBlockedUntil = Date.now() + waitSeconds * 1000;
    throw new Error(`NDLサーチがアクセスを制限中です。${waitSeconds}秒ほど待ってから再検索してください。`);
  }
  if (!res.ok) throw new Error(`NDLサーチ API エラー (${res.status})`);
  const xml = new DOMParser().parseFromString(await res.text(), 'application/xml');
  if (xml.querySelector('parsererror')) throw new Error('NDLサーチからXML以外の応答が返りました');

  // API結果からタイトル・著者などを読み取り、ISBNまたはタイトルで重複を除きます。
  const uniqueBooks = new Map();
  Array.from(xml.getElementsByTagName('item')).forEach(item => {
    const title = getXmlText(item, 'title') || 'タイトル不明';
    const identifiers = Array.from(item.getElementsByTagName('*'))
      .filter(el => el.localName === 'identifier')
      .map(el => el.textContent.trim());
    const isbn = identifiers.map(value => value.match(/(?:ISBN(?:-1[03])?:?\s*)?((?:97[89])?\d{9}[\dX])/i)?.[1]).find(Boolean) || '';
    const link = getXmlText(item, 'link');
    const key = isbn || normalizeBookText(title);
    if (!uniqueBooks.has(key)) {
      uniqueBooks.set(key, {
        title,
        pages: 180,
        category: getXmlText(item, 'subject'),
        creator: getXmlText(item, 'creator'),
        publisher: getXmlText(item, 'publisher'),
        date: getXmlText(item, 'date'),
        source: 'NDLサーチ',
        link,
        isbn,
        relevance: isIsbn ? (isbn.replace(/-/g, '') === query.replace(/-/g, '') ? 100 : 0) : scoreBookTitle(title, query)
      });
    }
  });
  // タイトル一致度の高い候補を先頭にして、同じ検索語の結果をキャッシュします。
  const books = Array.from(uniqueBooks.values())
    .sort((a, b) => b.relevance - a.relevance);
  NDL_SEARCH_CACHE.set(cacheKey, books);
  return books;
}

// 入力文字列をタイトルまたはISBNと判定して検索し、候補一覧を画面に表示します。
async function searchBooks() {
  if (searchInProgress) return;
  if (state.currentBooks.length >= 3) {
    alert('すでに羽化しています！「新しい卵を育てる」を押してください。');
    return;
  }
  const raw = document.getElementById('search-input').value.trim();
  if (!raw) return;

  const resultsEl = document.getElementById('results');
  resultsEl.innerHTML = '<div class="status-msg">検索中...</div>';
  searchInProgress = true;
  document.getElementById('search-btn').disabled = true;

  const cleanIsbn = raw.replace(/-/g, '');
  const isIsbn = /^(978|979)?\d{9}[\dX]$/i.test(cleanIsbn);

  try {
    const books = (await searchNdl(isIsbn ? cleanIsbn : raw, isIsbn)).slice(0, 8);

    resultsEl.innerHTML = '';
    if (books.length === 0) {
      resultsEl.innerHTML = '<div class="status-msg">本が見つかりませんでした。</div>';
      return;
    }

    // 各候補の表示要素を作成します。タイトル等はtextContentで安全に表示します。
    books.forEach(book => {
      const div = document.createElement('div');
      div.className = 'book-item';
      const info = document.createElement('div');
      info.className = 'book-info';
      const title = document.createElement('div');
      title.className = 'book-title';
      title.textContent = book.title;
      const meta = document.createElement('div');
      meta.className = 'book-meta';
      const details = [book.creator, book.publisher, book.date].filter(Boolean).join(' / ');
      meta.textContent = `${details ? `${details} / ` : ''}約 ${book.pages} ページ`;
      info.append(title, meta);
      const actions = document.createElement('div');
      actions.className = 'book-actions';
      const detailButton = document.createElement('button');
      detailButton.className = 'detail-btn';
      detailButton.type = 'button';
      detailButton.textContent = '詳細を見る';
      detailButton.onclick = () => openBookModal(book);
      const addButton = document.createElement('button');
      addButton.className = 'add-btn';
      addButton.type = 'button';
      addButton.textContent = '食べさせる';
      actions.append(detailButton, addButton);
      div.append(info, actions);
      addButton.onclick = () => feedBook(book);
      resultsEl.appendChild(div);
    });
  } catch (e) {
    console.error('NDLサーチ検索エラー:', e);
    const detail = e instanceof TypeError
      ? 'ブラウザからAPIへの接続が拒否されました（CORSまたはネットワーク制限の可能性があります）。'
      : (e.message || '不明なエラー');
    resultsEl.textContent = `検索に失敗しました。${detail}`;
  } finally {
    searchInProgress = false;
    document.getElementById('search-btn').disabled = false;
  }
}

// 本の書誌情報をモーダルに表示します。
function openBookModal(book) {
  const modal = document.getElementById('book-modal');
  document.getElementById('book-modal-title').textContent = book.title;
  const details = document.getElementById('book-details');
  details.replaceChildren();
  [
    ['著者', book.creator],
    ['出版社', book.publisher],
    ['出版年', book.date],
    ['分類', book.category],
    ['ISBN', book.isbn],
    ['ページ数', `約 ${book.pages} ページ`]
  ].filter(([, value]) => value).forEach(([label, value]) => {
    const row = document.createElement('div');
    row.className = 'book-detail-row';
    const term = document.createElement('dt');
    term.textContent = label;
    const description = document.createElement('dd');
    description.textContent = value;
    row.append(term, description);
    details.appendChild(row);
  });
  const sourceLink = document.getElementById('modal-source-link');
  sourceLink.hidden = !book.link;
  if (book.link) sourceLink.href = book.link;
  document.getElementById('modal-feed-btn').onclick = () => {
    modal.close();
    feedBook(book);
  };
  modal.showModal();
}

// 選んだ本を育成に使い、読書記録と成長段階を更新します。
function feedBook(book) {
  if (state.currentBooks.length >= 3) return;
  state.totalBooks += 1;
  state.currentBooks.push(book);
  state.readingHistory.push({
    title: book.title,
    creator: book.creator || '',
    publisher: book.publisher || '',
    date: book.date || '',
    pages: book.pages,
    readAt: new Date().toISOString()
  });

  if (state.currentBooks.length === 3) {
    const type = judgeButterflyType(state.currentBooks);
    state.evolvedType = type;
    if (!state.zukan.includes(type)) state.zukan.push(type);
    alert(`おめでとうございます！『${BUTTERFLY_TYPES[type].name}』に羽化しました！`);
  } else {
    alert(`『${book.title}』を食べました！`);
  }
  saveState();
  updateDisplay();
}

// 図鑑を描画し、まだ見つけていないチョウはシルエットで表示します。
function renderZukan() {
  const grid = document.getElementById('zukan-grid');
  grid.innerHTML = '';
  Object.keys(BUTTERFLY_TYPES).forEach(key => {
    const b = BUTTERFLY_TYPES[key];
    const unlocked = state.zukan.includes(key);
    const card = document.createElement('div');
    card.className = `zukan-card ${unlocked ? 'unlocked' : ''}`;
    card.innerHTML = `
      <div class="zukan-svg" style="${unlocked ? '' : 'filter:brightness(0) opacity(0.15);'}">${getButterflySVG(key)}</div>
      <div class="zukan-name">${unlocked ? b.name : '？？？'}</div>
      <div class="zukan-cond">${unlocked ? b.desc : '条件を満たして羽化させよう'}</div>
    `;
    grid.appendChild(card);
  });
}

// 食べさせた本を新しい順に並べて読書記録へ表示します。
function renderReadingHistory() {
  const list = document.getElementById('reading-history');
  list.replaceChildren();
  if (state.readingHistory.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'status-msg';
    empty.textContent = '食べさせた本はまだありません。';
    list.appendChild(empty);
    return;
  }

  state.readingHistory.map((record, index) => ({ record, index })).reverse().forEach(({ record, index }) => {
    const item = document.createElement('article');
    item.className = 'history-item';
    const heading = document.createElement('div');
    heading.className = 'history-item-heading';
    const title = document.createElement('h3');
    title.textContent = record.title;
    const deleteButton = document.createElement('button');
    deleteButton.className = 'history-delete-btn';
    deleteButton.type = 'button';
    deleteButton.textContent = '削除';
    deleteButton.setAttribute('aria-label', `「${record.title}」の履歴を削除`);
    deleteButton.addEventListener('click', () => {
      if (!confirm(`「${record.title}」の読書履歴を削除しますか？`)) return;
      state.readingHistory.splice(index, 1);
      saveState();
      renderReadingHistory();
    });
    heading.append(title, deleteButton);
    const date = document.createElement('time');
    date.className = 'history-date';
    date.dateTime = record.readAt;
    date.textContent = new Date(record.readAt).toLocaleString('ja-JP', {
      year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    const meta = document.createElement('p');
    meta.className = 'history-meta';
    meta.textContent = [record.creator, record.publisher, record.date, `約${record.pages}ページ`].filter(Boolean).join(' / ');
    item.append(heading, date, meta);
    list.appendChild(item);
  });
}

// 検索ボタンとEnterキーの両方から、本の検索を実行できるようにします。
document.getElementById('search-btn').addEventListener('click', searchBooks);
document.getElementById('search-input').addEventListener('keypress', e => {
  if (e.key === 'Enter') searchBooks();
});
document.getElementById('modal-close').addEventListener('click', () => {
  document.getElementById('book-modal').close();
});
document.getElementById('book-modal').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.getElementById('zukan-reset-btn').addEventListener('click', () => {
  if (state.zukan.length === 0) return;
  if (!confirm('見つけた仲間の記録をすべて消して、図鑑をリセットしますか？')) return;
  state.zukan = [];
  saveState();
  renderZukan();
});
// タブをクリックしたら、選択中の見た目と表示内容を切り替えます。
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
  });
});

// ページを開いたとき、保存済みの育成状態を画面に反映します。
updateDisplay();
// 画面を見ている間は、段階に合わせてセリフをランダムに変えます。
window.setInterval(showRandomSpeech, 7000);
