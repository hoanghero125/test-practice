// ── State ──
let batchSize = 25, rangeIdx = 0, shuffleQ = false, shuffleA = false, randomMode = false;
// quizQs[i]: { num, question, opts, ans, explain,
//              selected: null until graded, then the picked keys; draft: multi-answer picks not yet submitted }
let quizQs = [], cur = 0;
let currentSubject = 'csattt';
let splitByChapter = false;
let currentChapter = null;

function currentQs() {
  return (SUBJECTS && SUBJECTS[currentSubject] && SUBJECTS[currentSubject].questions) || [];
}


// ── Utils ──
function $(id) { return document.getElementById(id); }
function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
// Options that refer to other options: by letter ("Both A and C", "Cả A, B, C đều sai") or by
// position ("All of the above", "Tất cả đều sai"). The patterns match the whole option so that
// e.g. CSDL attribute lists ("{A, B, C}", "SELECT A, B") are never mistaken for references.
const OPT_LETTER_REF = /^((?:[Bb]oth|[Nn]either|[Aa]ny of|[Aa]ll of|[Cc]ả|[Gg]ồm)\s+)([A-E](?:\s*(?:,|and|or|nor|và|hoặc)\s*[A-E])+)(\s*(?:are correct|are wrong|đều đúng|đều sai|đúng|sai|là đúng|, alone or combined)?\.?)$/;
const OPT_META = [
  /^(all|none) of (the )?(above|others?|other three)\.?$/i,
  /^(neither|both|none|all three|all are (correct|wrong)|both are (correct|wrong)|both cases|neither case)\.?$/i,
  /^(tất cả|các|cả [23])\s.*(đều|đếu)\s+(không\s+)?(đúng|sai)\.?$/iu,
  /^(tất cả các|cả [23]) (phương án|đáp án|ý|hệ thống)( trên)?\.?$/iu,
  /^không có phương án nào đúng\.?$/iu,
];
const isRefOption = t => OPT_LETTER_REF.test(t.trim()) || OPT_META.some(r => r.test(t.trim()));

// Shuffle the content options, keep reference options last (in their original order), and
// rewrite letter references to the letters the referenced options end up at.
function shuffleOptions(opts) {
  const ordered = [...shuffle(opts.filter(o => !isRefOption(o.text))), ...opts.filter(o => isRefOption(o.text))];
  const label = Object.fromEntries(ordered.map((o, i) => [o.key, 'ABCDE'[i]]));
  return ordered.map(o => {
    const m = o.text.trim().match(OPT_LETTER_REF);
    if (!m) return o;
    const letters = m[2].match(/[A-E]/g).map(l => label[l.toLowerCase()]).sort();
    let i = 0;
    return { ...o, text: m[1] + m[2].replace(/[A-E]/g, () => letters[i++]) + m[3] };
  });
}

function getRanges(bs) {
  const qs = currentQs();
  if (qs.length === 0) return [];

  // Chapter mode: return one entry per chapter present in the pool
  if (splitByChapter) {
    const titles = (SUBJECTS[currentSubject] && SUBJECTS[currentSubject].chapters) || {};
    const order  = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5'];
    const seen   = new Set();
    const ranges = [];
    for (const ch of order) {
      const count = qs.filter(q => q.chapter === ch).length;
      if (count > 0) {
        ranges.push({
          start: 0, end: 0, key: ch,
          label: `${titles[ch] || ('Chương ' + ch.replace('ch',''))}  (${count} câu)`
        });
        seen.add(ch);
      }
    }
    // Any chapter ids not in the standard order
    for (const q of qs) {
      if (q.chapter && !seen.has(q.chapter)) {
        const count = qs.filter(x => x.chapter === q.chapter).length;
        ranges.push({ start: 0, end: 0, key: q.chapter, label: `${titles[q.chapter] || q.chapter}  (${count} câu)` });
        seen.add(q.chapter);
      }
    }
    return ranges;
  }

  if (bs >= qs.length) return [{
    start: 0, end: qs.length,
    label: `Tất cả — Câu 1 → ${qs[qs.length - 1].num} (${qs.length} câu)`
  }];
  const r = [];
  for (let i = 0; i < qs.length; i += bs) {
    const end = Math.min(i + bs, qs.length);
    r.push({ start: i, end, label: `Câu ${qs[i].num} → ${qs[end - 1].num}  (${end - i} câu)` });
  }
  return r;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
  $('theme-toggle').style.display = id === 'home' ? '' : 'none';
  window.scrollTo(0, 0);
}

// ── Home: batch + range ──
function updateRangeVisibility() {
  if (splitByChapter) {
    $('range-row').style.display = 'block';
    return;
  }
  $('range-row').style.display = (randomMode || batchSize >= currentQs().length) ? 'none' : 'block';
}

function buildRanges() {
  const sel = $('range-sel');
  const ranges = getRanges(batchSize);
  sel.innerHTML = ranges.map((r, i) => `<option value="${i}">${r.label}</option>`).join('');
  rangeIdx = 0;
  updateRangeVisibility();
}

// ── Subjects ──
function initSubjects() {
  // Build subject dropdown in declared order
  const sel = $('subject-sel');
  const order = (typeof SUBJECT_ORDER !== 'undefined' && SUBJECT_ORDER.length)
    ? SUBJECT_ORDER
    : Object.keys(SUBJECTS);
  const def = (typeof DEFAULT_SUBJECT !== 'undefined') ? DEFAULT_SUBJECT : order[0];

  const optionHtml = k => {
    const s = SUBJECTS[k];
    const n = s && s.questions ? s.questions.length : 0;
    return `<option value="${k}">${s ? s.name : k}${n ? '' : ' (chưa có dữ liệu)'}</option>`;
  };
  sel.innerHTML = (typeof SUBJECT_GROUPS !== 'undefined')
    ? SUBJECT_GROUPS.map(g => `<optgroup label="${g.label}">${g.subjects.map(optionHtml).join('')}</optgroup>`).join('')
    : order.map(optionHtml).join('');

  // Default if available, else first that has data
  const hasData = order.filter(k => SUBJECTS[k] && SUBJECTS[k].questions.length > 0);
  currentSubject = SUBJECTS[def] && SUBJECTS[def].questions.length > 0
    ? def
    : (hasData[0] || order[0]);
  sel.value = currentSubject;

  updateSubjectUI();
}

function updateSubjectUI() {
  const qs = currentQs();
  $('brand-count').textContent = `${qs.length} CÂU`;

  // "Tất cả" button gets the current subject's total
  const allBtn = $('count-all');
  if (allBtn) allBtn.dataset.count = qs.length;

  // "Theo chương" button visibility (depends on subject chapters + mode)
  updateChapterBtnVisibility();

  // Empty-state banner
  const empty = $('empty-banner');
  const startBtn = $('btn-start');
  if (qs.length === 0) {
    empty.style.display = '';
    startBtn.disabled = true;
    startBtn.style.opacity = '0.4';
    startBtn.style.pointerEvents = 'none';
    $('range-row').style.display = 'none';
  } else {
    empty.style.display = 'none';
    startBtn.disabled = false;
    startBtn.style.opacity = '';
    startBtn.style.pointerEvents = '';
  }

  buildRanges();
}

$('subject-sel').addEventListener('change', e => {
  currentSubject = e.target.value;
  // Reset chapter mode when switching subjects
  splitByChapter = false;
  currentChapter = null;
  // Clamp batchSize to new subject size
  const qs = currentQs();
  if (batchSize > qs.length && qs.length > 0) {
    // Reset to first fixed option
    const firstFixed = document.querySelector('.count-btn:not(#count-all):not(#count-chapter)');
    if (firstFixed) {
      batchSize = parseInt(firstFixed.dataset.count);
      document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
      firstFixed.classList.add('active');
    }
  }
  updateSubjectUI();
});

initSubjects();

function updateChapterBtnVisibility() {
  const chapterBtn = $('count-chapter');
  if (!chapterBtn) return;
  // Show only when: not random mode AND subject has chapters
  const hasChapters = currentQs().some(q => q.chapter);
  chapterBtn.style.display = (!randomMode && hasChapters) ? '' : 'none';
  // If we just hid it while it was active, fall back to "25"
  if (chapterBtn.style.display === 'none' && splitByChapter) {
    splitByChapter = false;
    currentChapter = null;
    batchSize = 25;
    document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
    const first = document.querySelector('.count-btn:not(#count-all):not(#count-chapter)');
    if (first) first.classList.add('active');
    buildRanges();
  }
}

document.querySelectorAll('.mode-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    randomMode = tab.dataset.mode === 'rand';
    if (randomMode) {
      shuffleQ = true; shuffleA = true;
      $('shuf-q').checked = true;
      $('shuf-a').checked = true;
      updateRangeVisibility();
    } else {
      shuffleQ = false; shuffleA = false;
      $('shuf-q').checked = false;
      $('shuf-a').checked = false;
      buildRanges();
    }
    updateChapterBtnVisibility();
  });
});

document.querySelectorAll('.count-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const v = btn.dataset.count;
    if (v === 'chapter') {
      // Split-by-chapter mode: repopulate range-sel with chapters
      splitByChapter = true;
      currentChapter = null;
      buildRanges();
      updateRangeVisibility();
    } else {
      splitByChapter = false;
      currentChapter = null;
      batchSize = parseInt(v);
      if (randomMode) {
        updateRangeVisibility();
      } else {
        buildRanges();
      }
    }
  });
});

$('range-sel').addEventListener('change', e => {
  rangeIdx = parseInt(e.target.value);
  if (splitByChapter) {
    const ranges = getRanges(batchSize);
    currentChapter = ranges[rangeIdx] ? ranges[rangeIdx].key : null;
  }
});
$('shuf-q').addEventListener('change', e => { shuffleQ = e.target.checked; });
$('shuf-a').addEventListener('change', e => { shuffleA = e.target.checked; });

// ── Start ──
function startQuiz() {
  const qs = currentQs();
  if (qs.length === 0) return;
  let batch;
  let pool = qs;

  if (splitByChapter) {
    // Narrow pool to selected chapter
    rangeIdx = parseInt($('range-sel').value || 0);
    const ranges = getRanges(batchSize);
    const range = ranges[Math.min(rangeIdx, ranges.length - 1)];
    currentChapter = range ? range.key : null;
    pool = currentChapter ? qs.filter(q => q.chapter === currentChapter) : qs;
    if (randomMode) {
      batch = shuffle(pool).slice(0, batchSize);
    } else {
      // Whole chapter (no sub-range slicing for v1)
      batch = pool.slice();
      if (shuffleQ) batch = shuffle(batch);
    }
  } else if (randomMode) {
    batch = shuffle(qs).slice(0, batchSize);
  } else {
    rangeIdx = parseInt($('range-sel').value || 0);
    const ranges = getRanges(batchSize);
    const range = ranges[Math.min(rangeIdx, ranges.length - 1)];
    batch = qs.slice(range.start, range.end);
    if (shuffleQ) batch = shuffle(batch);
  }

  quizQs = batch.map(q => {
    let opts = ['a', 'b', 'c', 'd', 'e'].filter(k => q[k]).map(k => ({ key: k, text: q[k] }));
    if (shuffleA) opts = shuffleOptions(opts);
    return { num: q.num, question: q.q, opts, ans: q.ans, explain: explainFor(currentSubject, q), selected: null, draft: [] };
  });

  cur = 0;
  showScreen('quiz');
  renderQ();
}

// Explanations live in data/explain/<subject>.js as { num: { p: <start of the question>, e: <text> } }.
// The prefix guards against a renumbered question bank showing the wrong explanation.
function explainFor(subject, q) {
  const x = ((window.EXPLAIN_DATA || {})[subject] || {})[q.num];
  if (!x) return '';
  if (!q.q.startsWith(x.p)) {
    console.warn(`Giải thích ${subject} #${q.num} không khớp với câu hỏi — bỏ qua`);
    return '';
  }
  return x.e;
}

$('btn-start').addEventListener('click', startQuiz);
$('btn-back').addEventListener('click', () => showScreen('home'));
$('btn-home2').addEventListener('click', () => showScreen('home'));
$('btn-retry').addEventListener('click', startQuiz);

// ── Render question ──
const LABELS = ['A', 'B', 'C', 'D', 'E'];
const isGraded = q => Array.isArray(q.selected);
const isCorrect = q => isGraded(q) && q.selected.length === q.ans.length && q.selected.every(k => q.ans.includes(k));
function tally() {
  let ok = 0, bad = 0;
  for (const q of quizQs) if (isGraded(q)) isCorrect(q) ? ok++ : bad++;
  return { ok, bad };
}

// animate: false when re-drawing the same question (after a pick or grading), so it doesn't flicker.
function renderQ(animate = true) {
  const q = quizQs[cur];
  const total = quizQs.length;
  const graded = isGraded(q);
  const need = q.ans.length;
  const { ok, bad } = tally();

  $('qc-cur').textContent = cur + 1;
  $('qc-tot').textContent = total;
  $('sc-ok').textContent = ok;
  $('sc-bad').textContent = bad;
  $('pbar').style.width = ((ok + bad) / total * 100) + '%';
  if (animate) {
    $('q-text').innerHTML = richText(q.question);
    const card = document.querySelector('.q-card');
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
  }
  // Multi-answer questions (ans like "bd"): toggle options freely, grade on "Xác nhận".
  $('q-hint').textContent = need > 1 ? `Chọn ${need} đáp án` : '';
  $('q-hint').style.display = need > 1 ? '' : 'none';

  const container = $('options');
  container.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.dataset.key = opt.key;
    if (animate) btn.style.animationDelay = (i * 0.05) + 's';
    else btn.style.animation = 'none';
    let mark = LABELS[i];
    if (graded) {
      btn.disabled = true;
      if (q.ans.includes(opt.key)) { btn.classList.add('state-correct'); mark = '✓'; }
      else if (q.selected.includes(opt.key)) { btn.classList.add('state-wrong'); mark = '✗'; }
      else btn.classList.add('state-dim');
    } else {
      if (q.draft.includes(opt.key)) btn.classList.add('state-picked');
      btn.addEventListener('click', () => pickOption(i));
    }
    btn.innerHTML = `<span class="opt-key">${mark}</span><span class="opt-text">${escHtml(opt.text)}</span>`;
    container.appendChild(btn);
  });

  const submit = $('btn-submit');
  submit.classList.toggle('show', !graded && need > 1);
  submit.disabled = q.draft.length === 0;
  submit.textContent = `Xác nhận (${q.draft.length}/${need})`;

  renderFeedback(q);

  $('btn-prev').classList.toggle('show', cur > 0);
  const next = $('btn-next');
  next.classList.toggle('show', graded);
  next.textContent = cur === total - 1 ? 'Xem kết quả →' : 'Câu tiếp theo →';

  const n = q.opts.length;
  $('kbd-hint').innerHTML =
    `<span><kbd>1</kbd>–<kbd>${n}</kbd> chọn ${LABELS[0]}–${LABELS[n - 1]}</span>` +
    `<span><kbd>Enter</kbd> ${need > 1 ? 'xác nhận / ' : ''}câu tiếp</span>` +
    `<span><kbd>←</kbd> <kbd>→</kbd> chuyển câu</span>`;
}

function renderFeedback(q) {
  const fb = $('feedback');
  if (!isGraded(q)) { fb.className = 'feedback'; fb.innerHTML = ''; return; }
  const ok = isCorrect(q);
  const letters = q.opts.map((o, i) => q.ans.includes(o.key) ? LABELS[i] : null).filter(Boolean).join(', ');
  fb.className = 'feedback show ' + (ok ? 'fb-ok' : 'fb-bad');
  fb.innerHTML = `
    <div class="fb-head">
      <span class="fb-verdict">${ok ? '✓ Chính xác' : '✗ Chưa chính xác'}</span>
      <span class="fb-ans">Đáp án đúng: <strong>${letters}</strong></span>
    </div>` +
    (q.explain ? `<div class="fb-body"><div class="fb-label">Giải thích</div><div class="fb-text">${richText(q.explain)}</div></div>` : '');
}

// ── Answer ──
// i: displayed position. Single-answer questions are graded at once; multi-answer ones toggle a pick.
function pickOption(i) {
  const q = quizQs[cur];
  if (isGraded(q) || i >= q.opts.length) return;
  const key = q.opts[i].key;
  if (q.ans.length === 1) return grade([key]);
  const at = q.draft.indexOf(key);
  if (at >= 0) q.draft.splice(at, 1); else q.draft.push(key);
  renderQ(false);
}

function grade(selected) {
  const q = quizQs[cur];
  if (isGraded(q) || selected.length === 0) return;
  q.selected = selected.slice();
  q.draft = [];
  renderQ(false);
  const fb = $('feedback');
  if (fb.getBoundingClientRect().bottom > window.innerHeight) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Forward only past a graded question; back freely.
function goNext() {
  if (!isGraded(quizQs[cur])) return;
  if (cur < quizQs.length - 1) {
    cur++;
    renderQ();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    showResult();
  }
}

function goPrev() {
  if (cur === 0) return;
  cur--;
  renderQ();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('btn-submit').addEventListener('click', () => grade(quizQs[cur].draft));
$('btn-next').addEventListener('click', goNext);
$('btn-prev').addEventListener('click', goPrev);

// Keyboard (quiz screen only): 1–5 pick by displayed position, Enter submit/next, ← → navigate.
document.addEventListener('keydown', e => {
  if (!$('quiz').classList.contains('active') || !quizQs[cur]) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.closest && e.target.closest('input, select, textarea')) return;
  const q = quizQs[cur];
  if (/^[1-9]$/.test(e.key)) {
    e.preventDefault();
    if (!e.repeat) pickOption(Number(e.key) - 1);
  } else if (e.key === 'Enter') {
    if (e.target.id === 'btn-back') return;
    e.preventDefault();  // a focused button would otherwise also fire its click → double step
    if (e.repeat) return;
    if (isGraded(q)) goNext();
    else if (q.draft.length) grade(q.draft);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    goNext();
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goPrev();
  }
});

// ── Result / Summary ──
let activeFilter = 'all';

function escHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Question text as HTML. Plain-text data tables — a header line ("A B C"), a line of dashes,
// then rows with the same number of columns — become real tables so the columns line up.
// Cells are split on whitespace, or on runs of 2+ spaces in a line that has them ("3  Eat the rich").
function richText(text) {
  const lines = text.split('\n');
  const cells = l => l.trim().split(/ {2,}/.test(l.trim()) ? / {2,}/ : /\s+/);
  const parts = [];
  let buf = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() && /^\s*-{5,}\s*$/.test(lines[i + 1] || '')) {
      const head = cells(lines[i]);
      const rows = [];
      let j = i + 2;
      while (j < lines.length && lines[j].trim() && cells(lines[j]).length === head.length) rows.push(cells(lines[j++]));
      if (head.length >= 2 && rows.length) {
        if (buf.length) parts.push(escHtml(buf.join('\n')));
        buf = [];
        const tr = (r, tag) => `<tr>${r.map(c => `<${tag}>${escHtml(c)}</${tag}>`).join('')}</tr>`;
        parts.push(`<table class="data-tbl"><thead>${tr(head, 'th')}</thead><tbody>${rows.map(r => tr(r, 'td')).join('')}</tbody></table>`);
        i = j - 1;
        continue;
      }
    }
    buf.push(lines[i]);
  }
  if (buf.length) parts.push(escHtml(buf.join('\n')));
  return parts.join('');
}

function buildReviewList(filter) {
  activeFilter = filter;
  document.querySelectorAll('.f-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === filter));

  const done = quizQs.filter(isGraded);
  const items = filter === 'all' ? done : done.filter(q => isCorrect(q) === (filter === 'ok'));
  const container = $('review-list');
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:40px 0;font-size:14px">Không có câu nào</div>`;
    return;
  }

  items.forEach((q, idx) => {
    const isOk = isCorrect(q);
    const textOf = k => q.opts.find(o => o.key === k).text;
    const div = document.createElement('div');
    div.className = 'rev-item ' + (isOk ? 'item-ok' : 'item-bad');
    div.style.animationDelay = (idx * 0.03) + 's';
    div.style.animation = 'fadeUp .25s ease both';

    const row = (text, ok) => `
      <div class="rev-ans-row ${ok ? 'row-ok' : 'row-bad'}">
        <span class="rev-text">${escHtml(text)}</span>
        <span class="rev-icon">${ok ? '✓' : '✗'}</span>
      </div>`;
    // what was picked (✓/✗ each), then any correct options that were missed
    const answersHtml = q.selected.map(k => row(textOf(k), q.ans.includes(k))).join('')
      + [...q.ans].filter(k => !q.selected.includes(k)).map(k => row(textOf(k), true)).join('');

    div.innerHTML = `
      <div class="rev-top">
        <span class="rev-num">Câu ${q.num}</span>
        <span class="rev-status ${isOk ? 'sok' : 'sbad'}">${isOk ? '✓ Đúng' : '✗ Sai'}</span>
      </div>
      <div class="rev-q">${richText(q.question)}</div>
      <div class="rev-answers">${answersHtml}</div>` +
      (q.explain ? `<details class="rev-explain"><summary>Giải thích</summary><div class="fb-text">${richText(q.explain)}</div></details>` : '');

    container.appendChild(div);
  });
}

document.querySelectorAll('.f-tab').forEach(tab => {
  tab.addEventListener('click', () => buildReviewList(tab.dataset.filter));
});

// ── Theme ──
(function() {
  const html = document.documentElement;
  const saved = localStorage.getItem('theme');

  function applyTheme(theme) {
    if (theme === 'light') {
      html.setAttribute('data-theme', 'light');
    } else {
      html.removeAttribute('data-theme');
    }
  }

  applyTheme(saved || 'dark');

  $('theme-toggle').addEventListener('click', () => {
    const isLight = html.getAttribute('data-theme') === 'light';
    const next = isLight ? 'dark' : 'light';
    localStorage.setItem('theme', next);
    applyTheme(next);
  });
})();

function showResult() {
  const total = quizQs.length;
  const { ok: okCount, bad: badCount } = tally();
  const pct = Math.round(okCount / total * 100);
  const emoji = pct >= 90 ? '🏆' : pct >= 75 ? '🎯' : pct >= 60 ? '📖' : pct >= 40 ? '💪' : '🔄';
  const title = pct >= 90 ? 'Xuất sắc!' : pct >= 75 ? 'Hoàn thành tốt!' : pct >= 60 ? 'Khá tốt!' : pct >= 40 ? 'Cần cố gắng thêm!' : 'Tiếp tục ôn luyện!';

  $('res-emoji').textContent = emoji;
  $('res-title').textContent = title;
  $('res-desc').textContent = `Hoàn thành ${total} câu · ${okCount} đúng, ${badCount} sai`;
  $('res-ok').textContent = okCount;
  $('res-bad').textContent = badCount;
  $('res-pct').textContent = pct + '%';

  $('rh-counts').textContent = `${total} câu · ${badCount} câu sai`;

  buildReviewList('all');
  showScreen('result');
}
