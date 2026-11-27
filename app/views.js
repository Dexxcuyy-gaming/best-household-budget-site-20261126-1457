// DanaKeluarga — semua halaman situs. Setiap halaman dirender dari state (store.js),
// jadi tambah/ubah/hapus langsung terlihat di dashboard, anggaran, dan laporan.
const SAMPLE_TODAY = '2026-11-27';
const REPORT_MONTHS = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
const ui = { txSearch: '', txCategory: '', txSort: 'date-desc', reportMonth: '2026-11', trendRange: '11' };

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pctClass(p) { return p > 100 ? 'over' : (p >= 90 ? 'warn' : 'ok'); }

function progressBar(p) {
  const capped = Math.min(100, Math.max(0, p));
  const cls = p > 100 ? 'progress over' : (p >= 90 ? 'progress warn' : 'progress');
  return '<div class="' + cls + '" role="progressbar" aria-valuenow="' + Math.round(p) + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + capped + '%"></span></div>';
}

// ---------- Dashboard ----------
function renderDashboard() {
  const t = totalsForMonth(SAMPLE_MONTH);
  const rate = t.income > 0 ? Math.round((t.saved / t.income) * 1000) / 10 : 0;
  const totalBudget = CATEGORIES.reduce(function (s, c) { return s + budgetFor(c.id); }, 0);
  const budgetPct = Math.round((t.spending / totalBudget) * 100);
  const over = CATEGORIES.filter(function (c) { return (t.byCategory[c.id] || 0) > budgetFor(c.id); });
  const perCapita = Math.round(t.spending / 4);
  const vsNational = Math.round(((perCapita - 1500556) / 1500556) * 100);

  const catRows = CATEGORIES.map(function (c) {
    return { label: c.name, value: t.byCategory[c.id] || 0, color: c.color };
  }).filter(function (r) { return r.value > 0; }).sort(function (a, b) { return b.value - a.value; });

  const recent = state.transactions.slice().sort(function (a, b) { return b.date < a.date ? -1 : 1; }).slice(0, 5);
  const due = unpaidBills();

  let callout = '';
  if (over.length > 0) {
    callout = '<div class="callout bad"><strong>' + over.length + ' kategori melewati anggaran</strong>' +
      over.map(function (c) { return c.name; }).join(', ') + ' sudah di atas batas bulan ini. Lihat <a href="#/anggaran">perencana anggaran</a>.</div>';
  } else if (budgetPct >= 90) {
    callout = '<div class="callout"><strong>Pengeluaran sudah ' + budgetPct + '% dari anggaran</strong>' +
      'Masih dalam batas, tapi sisa ruang tinggal ' + formatIDR(totalBudget - t.spending) + '. Pantau kategori Belanja Harian dan Pendidikan.</div>';
  } else {
    callout = '<div class="callout good"><strong>Anggaran aman: ' + budgetPct + '% terpakai</strong>' +
      'Sisa anggaran ' + formatIDR(totalBudget - t.spending) + ' untuk 3 hari terakhir November.</div>';
  }

  return '' +
  '<div class="page-head"><h1>Dashboard — November 2026</h1>' +
  '<p class="lede">Uang keluarga Santoso bulan ini, dalam sekali lihat: masuk, keluar, dan berapa yang berhasil ditabung.</p></div>' +
  callout +
  '<div class="grid-4">' +
    '<div class="stat"><div class="label">Pemasukan</div><div class="value">' + formatIDR(t.income) + '</div><div class="sub">Gaji + usaha warung + bunga</div></div>' +
    '<div class="stat"><div class="label">Pengeluaran</div><div class="value">' + formatIDR(t.spending) + '</div><div class="sub">' + t.count + ' transaksi · ' + budgetPct + '% dari anggaran</div></div>' +
    '<div class="stat"><div class="label">Berhasil ditabung</div><div class="value positive">' + formatIDR(t.saved) + '</div><div class="sub">Tingkat tabungan ' + rate + '% dari pemasukan</div></div>' +
    '<div class="stat"><div class="label">Tagihan belum dibayar</div><div class="value">' + due.length + ' tagihan</div><div class="sub">' + formatIDR(due.reduce(function (s, b) { return s + b.amount; }, 0)) + ' · <a href="#/tagihan">lihat tagihan</a></div></div>' +
  '</div>' +
  '<div class="grid-2">' +
    '<section class="card"><h2>Pengeluaran per kategori</h2>' + horizontalBars(catRows, { aria: 'pengeluaran November 2026 per kategori' }) +
    '<p class="chart-note">Belanja Harian paling besar (' + formatIDR(t.byCategory.belanja) + '), diikuti Pendidikan (' + formatIDR(t.byCategory.pendidikan) + ').</p></section>' +
    '<section class="card"><h2>Tren 11 bulan terakhir</h2>' + lineChart(trendPoints()) +
    '<p class="chart-note">Pemasukan selalu di atas pengeluaran sejak Januari 2026 — keluarga ini menabung setiap bulan.</p></section>' +
  '</div>' +
  '<div class="grid-2">' +
    '<section class="card"><h2>Transaksi terbaru</h2>' + txTableRows(recent, false) +
    '<p style="margin-top:12px"><a href="#/transaksi">Lihat semua ' + state.transactions.length + ' transaksi &rarr;</a></p></section>' +
    '<section class="card"><h2>Bandingkan dengan rata-rata nasional</h2>' +
    '<div class="kv"><span>Pengeluaran keluarga (4 orang)</span><b>' + formatIDR(t.spending) + '</b></div>' +
    '<div class="kv"><span>Per orang per bulan</span><b>' + formatIDR(perCapita) + '</b></div>' +
    '<div class="kv"><span>Rata-rata nasional per kapita</span><b>Rp 1.500.556</b></div>' +
    '<div class="kv"><span>Selisih</span><b>' + vsNational + '% di atas rata-rata</b></div>' +
    '<p class="small muted" style="margin-top:10px">Wajar untuk Jakarta: pengeluaran riil per kapita DKI Jakarta sekitar Rp 1,66 juta/bulan, tertinggi di Indonesia. Sumber: BPS, Susenas Maret 2024 &amp; Indikator Kesejahteraan Rakyat 2024.</p>' +
    '<p><a href="#/laporan">Buka laporan lengkap &rarr;</a></p></section>' +
  '</div>';
}

// ---------- Tabel transaksi ----------
function txTableRows(rows, withActions) {
  if (rows.length === 0) return '<p class="muted">Belum ada transaksi yang cocok.</p>';
  let h = '<div class="table-wrap"><table><thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th class="amount">Jumlah</th>';
  if (withActions) h += '<th><span class="muted">Aksi</span></th>';
  h += '</tr></thead><tbody>';
  rows.forEach(function (t) {
    const c = categoryById(t.category);
    h += '<tr><td>' + formatDateID(t.date) + '</td><td><span class="cat-dot" style="background:' + c.color + '"></span>' + escHtml(c.name) + '</td><td>' + escHtml(t.note) + '</td><td class="amount">−' + formatIDR(t.amount) + '</td>';
    if (withActions) h += '<td class="row-actions"><button type="button" class="btn btn-ghost btn-small" data-action="edit-tx" data-id="' + t.id + '">Ubah</button><button type="button" class="btn btn-danger btn-small" data-action="delete-tx" data-id="' + t.id + '">Hapus</button></td>';
    h += '</tr>';
  });
  return h + '</tbody></table></div>';
}

function filteredTransactions() {
  let rows = state.transactions.filter(function (t) { return monthKeyOf(t.date) === SAMPLE_MONTH; });
  if (ui.txCategory) rows = rows.filter(function (t) { return t.category === ui.txCategory; });
  if (ui.txSearch) {
    const q = ui.txSearch.toLowerCase();
    rows = rows.filter(function (t) { return t.note.toLowerCase().indexOf(q) >= 0 || categoryById(t.category).name.toLowerCase().indexOf(q) >= 0; });
  }
  const sorts = {
    'date-desc': function (a, b) { return b.date < a.date ? -1 : 1; },
    'date-asc': function (a, b) { return a.date < b.date ? -1 : 1; },
    'amount-desc': function (a, b) { return b.amount - a.amount; },
    'amount-asc': function (a, b) { return a.amount - b.amount; },
  };
  return rows.slice().sort(sorts[ui.txSort] || sorts['date-desc']);
}

function renderTxTableInto() {
  const rows = filteredTransactions();
  const el = document.getElementById('tx-table');
  if (el) el.innerHTML = txTableRows(rows, true);
  const count = document.getElementById('tx-count');
  if (count) count.textContent = rows.length + ' transaksi · total ' + formatIDR(rows.reduce(function (s, t) { return s + t.amount; }, 0));
}

function renderTransactions() {
  const opts = CATEGORIES.map(function (c) { return '<option value="' + c.id + '"' + (ui.txCategory === c.id ? ' selected' : '') + '>' + escHtml(c.name) + '</option>'; }).join('');
  return '' +
  '<div class="page-head"><h1>Transaksi — November 2026</h1>' +
  '<p class="lede">Semua pengeluaran bulan ini. Cari, urutkan, tambah, ubah, atau hapus — perubahan langsung mengubah dashboard dan anggaran.</p></div>' +
  '<section class="card"><h2>Tambah pengeluaran</h2>' +
  '<form id="tx-form"><input type="hidden" id="tx-id" value="">' +
  '<div class="form-grid">' +
  '<div class="field"><label for="tx-date">Tanggal</label><input type="date" id="tx-date" value="2026-11-27" min="2026-11-01" max="2026-11-30" required></div>' +
  '<div class="field"><label for="tx-category">Kategori</label><select id="tx-category">' + CATEGORIES.map(function (c) { return '<option value="' + c.id + '">' + escHtml(c.name) + '</option>'; }).join('') + '</select></div>' +
  '<div class="field"><label for="tx-note">Keterangan</label><input type="text" id="tx-note" placeholder="cth: Belanja pasar pagi" required maxlength="80"></div>' +
  '<div class="field"><label for="tx-amount">Jumlah (Rp)</label><input type="number" id="tx-amount" min="1000" step="500" placeholder="cth: 250000" required></div>' +
  '</div>' +
  '<button type="submit" class="btn btn-primary" id="tx-submit">Simpan transaksi</button> ' +
  '<button type="button" class="btn btn-ghost" id="tx-cancel" hidden>Batal ubah</button>' +
  '<span class="small muted" id="tx-form-note"></span></form></section>' +
  '<section class="card"><h2>Daftar pengeluaran</h2>' +
  '<div class="toolbar">' +
  '<div class="field"><label for="tx-search">Cari</label><input type="text" id="tx-search" placeholder="Cari keterangan atau kategori…" value="' + escHtml(ui.txSearch) + '"></div>' +
  '<div class="field"><label for="tx-filter">Kategori</label><select id="tx-filter"><option value="">Semua kategori</option>' + opts + '</select></div>' +
  '<div class="field"><label for="tx-sort">Urutkan</label><select id="tx-sort">' +
  '<option value="date-desc"' + (ui.txSort === 'date-desc' ? ' selected' : '') + '>Tanggal terbaru</option>' +
  '<option value="date-asc"' + (ui.txSort === 'date-asc' ? ' selected' : '') + '>Tanggal terlama</option>' +
  '<option value="amount-desc"' + (ui.txSort === 'amount-desc' ? ' selected' : '') + '>Jumlah terbesar</option>' +
  '<option value="amount-asc"' + (ui.txSort === 'amount-asc' ? ' selected' : '') + '>Jumlah terkecil</option>' +
  '</select></div>' +
  '<button type="button" class="btn btn-ghost" data-action="download-csv">Unduh CSV</button>' +
  '</div>' +
  '<p class="small muted" id="tx-count"></p>' +
  '<div id="tx-table"></div></section>';
}

// ---------- Anggaran ----------
function renderBudget() {
  const t = totalsForMonth(SAMPLE_MONTH);
  const totalBudget = CATEGORIES.reduce(function (s, c) { return s + budgetFor(c.id); }, 0);
  let items = '';
  CATEGORIES.forEach(function (c) {
    const spent = t.byCategory[c.id] || 0;
    const b = budgetFor(c.id);
    const p = b > 0 ? (spent / b) * 100 : 0;
    const remain = b - spent;
    items += '<div class="budget-item"><div class="budget-head"><span class="cat"><span class="cat-dot" style="background:' + c.color + '"></span>' + escHtml(c.name) + '</span>' +
      '<span><strong>' + formatIDR(spent) + '</strong> / ' + formatIDR(b) + ' &nbsp;<span class="pct ' + pctClass(p) + '">' + Math.round(p) + '%</span></span></div>' +
      progressBar(p) +
      '<div class="progress-row"><span>' + (remain >= 0 ? 'Sisa ' + formatIDR(remain) : 'Lebih ' + formatIDR(-remain) + ' dari anggaran') + '</span>' +
      '<span><label class="muted" for="bg-' + c.id + '">Ubah anggaran:</label> <input type="number" id="bg-' + c.id + '" value="' + b + '" min="0" step="50000" style="width:130px;display:inline-block"> ' +
      '<button type="button" class="btn btn-ghost btn-small" data-action="save-budget" data-id="' + c.id + '">Simpan</button></span></div></div>';
  });
  return '' +
  '<div class="page-head"><h1>Perencana Anggaran — November 2026</h1>' +
  '<p class="lede">Tetapkan batas belanja tiap kategori di awal bulan, lalu pantau sisanya. Anggaran total bulan ini ' + formatIDR(totalBudget) + ', terpakai ' + formatIDR(t.spending) + ' (' + Math.round((t.spending / totalBudget) * 100) + '%).</p></div>' +
  '<section class="card"><h2>Anggaran per kategori</h2>' + items + '</section>' +
  '<section class="card"><h2>Cara keluarga Santoso menyusun anggaran</h2>' +
  '<p>Anggaran disusun dari pengeluaran tiga bulan terakhir, lalu dipotong 5% untuk menambah tabungan. Belanja Harian dan Pendidikan adalah dua pos terbesar — keduanya sudah 97% terpakai di minggu terakhir, jadi minggu ini keluarga memasak dari stok kulkas dan menunda belanja yang tidak mendesak.</p>' +
  '<p class="small muted">Aturan praktis yang dipakai: kebutuhan pokok (belanja, listrik, transportasi, pendidikan) sekitar 70% pemasukan; tabungan dipotong di awal gajian, bukan dari sisa. Bandingkan dengan acuan BPS: rata-rata rumah tangga Indonesia membelanjakan sekitar separuh pengeluarannya untuk makanan (Susenas 2024: 50,1%).</p></section>';
}

// ---------- Tabungan ----------
function renderGoals() {
  const totalSaved = state.goals.reduce(function (s, g) { return s + g.saved; }, 0);
  const totalTarget = state.goals.reduce(function (s, g) { return s + g.target; }, 0);
  let cards = '';
  state.goals.forEach(function (g) {
    const p = (g.saved / g.target) * 100;
    cards += '<section class="card goal-card"><h3>' + escHtml(g.name) + '</h3>' +
      '<p class="target">Target ' + formatIDR(g.target) + ' · terkumpul <strong>' + formatIDR(g.saved) + '</strong> (' + Math.round(p) + '%)</p>' +
      progressBar(p) +
      '<p class="small muted">' + escHtml(g.note) + ' Kurang ' + formatIDR(g.target - g.saved) + ' lagi.</p>' +
      '<div class="goal-actions"><input type="number" id="add-' + g.id + '" min="1000" step="5000" placeholder="Tambah dana (Rp)" aria-label="Tambah dana ke ' + escHtml(g.name) + '">' +
      '<button type="button" class="btn btn-primary btn-small" data-action="add-goal-funds" data-id="' + g.id + '">Tambah dana</button></div></section>';
  });
  return '' +
  '<div class="page-head"><h1>Target Tabungan</h1>' +
  '<p class="lede">Empat target keluarga Santoso. Total terkumpul ' + formatIDR(totalSaved) + ' dari ' + formatIDR(totalTarget) + ' (' + Math.round((totalSaved / totalTarget) * 100) + '%).</p></div>' +
  '<div class="grid-2">' + cards + '</div>' +
  '<section class="card"><h2>Buat target baru</h2>' +
  '<form id="goal-form"><div class="form-grid">' +
  '<div class="field"><label for="goal-name">Nama target</label><input type="text" id="goal-name" placeholder="cth: Dana pendidikan" required maxlength="60"></div>' +
  '<div class="field"><label for="goal-target">Target (Rp)</label><input type="number" id="goal-target" min="100000" step="50000" placeholder="cth: 3000000" required></div>' +
  '</div><button type="submit" class="btn btn-primary">Simpan target</button></form></section>';
}

// ---------- Tagihan ----------
function renderBills() {
  const unpaid = unpaidBills();
  const unpaidTotal = unpaid.reduce(function (s, b) { return s + b.amount; }, 0);
  const sorted = state.bills.slice().sort(function (a, b) { return a.due < b.due ? -1 : 1; });
  let rows = '';
  sorted.forEach(function (b) {
    const late = !b.paid && b.due < SAMPLE_TODAY;
    const soon = !b.paid && b.due >= SAMPLE_TODAY;
    const badge = b.paid ? '<span class="badge paid">Lunas</span>' : (late ? '<span class="badge late">Telat — segera bayar</span>' : '<span class="badge due">Jatuh tempo ' + formatDateID(b.due) + '</span>');
    rows += '<tr><td>' + escHtml(b.name) + '</td><td>' + formatDateID(b.due) + '</td><td class="amount">' + formatIDR(b.amount) + '</td><td>' + badge + '</td>' +
      '<td class="row-actions"><button type="button" class="btn btn-ghost btn-small" data-action="toggle-bill" data-id="' + b.id + '">' + (b.paid ? 'Batalkan lunas' : 'Tandai lunas') + '</button></td></tr>';
  });
  return '' +
  '<div class="page-head"><h1>Tagihan &amp; Pengingat — November 2026</h1>' +
  '<p class="lede">Tagihan rutin keluarga. ' + unpaid.length + ' belum dibayar, total ' + formatIDR(unpaidTotal) + '. Tandai lunas begitu dibayar — status langsung tersimpan.</p></div>' +
  (unpaid.length > 0 ? '<div class="callout"><strong>' + unpaid.length + ' tagihan menunggu dibayar (' + formatIDR(unpaidTotal) + ')</strong>' + unpaid.map(function (b) { return escHtml(b.name) + ' — ' + formatIDR(b.amount) + ' (jatuh tempo ' + formatDateID(b.due) + ')'; }).join('; ') + '.</div>' : '<div class="callout good"><strong>Semua tagihan bulan ini lunas.</strong>Bagus — tidak ada denda keterlambatan.</div>') +
  '<section class="card"><h2>Semua tagihan</h2><div class="table-wrap"><table><thead><tr><th>Tagihan</th><th>Jatuh tempo</th><th class="amount">Jumlah</th><th>Status</th><th><span class="muted">Aksi</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
  '<p class="chart-note">Tips: bayar tagihan tetap (listrik, air, internet) di minggu pertama gajian, sebelum uangnya terpakai untuk yang lain.</p></section>';
}

// ---------- Laporan ----------
function renderReports() {
  const monthOptions = REPORT_MONTHS.map(function (k) {
    return '<option value="' + k + '"' + (ui.reportMonth === k ? ' selected' : '') + '>' + monthLabelID(k) + '</option>';
  }).join('');
  const t = totalsForMonth(ui.reportMonth);
  const byCat = categoryTotalsForMonth(ui.reportMonth) || {};
  const catRows = CATEGORIES.map(function (c) {
    return { label: c.name, value: byCat[c.id] || 0, color: c.color };
  }).filter(function (r) { return r.value > 0; }).sort(function (a, b) { return b.value - a.value; });
  const top = catRows[0];
  const points = trendPoints();
  const shown = ui.trendRange === '6' ? points.slice(-6) : points;
  const monthSpend = points.map(function (p) { return { label: p.label.replace(' 2026', ''), value: p.spending }; });
  const avgSpend = Math.round(points.reduce(function (s, p) { return s + p.spending; }, 0) / points.length);
  const avgSave = Math.round(points.reduce(function (s, p) { return s + (p.income - p.spending); }, 0) / points.length);

  return '' +
  '<div class="page-head"><h1>Laporan Keuangan Keluarga</h1>' +
  '<p class="lede">Pilih bulan untuk melihat rinciannya, dan pilih rentang tren untuk melihat pola sepanjang tahun.</p></div>' +
  '<section class="card"><h2>Pengeluaran ' + monthLabelID(ui.reportMonth) + ' per kategori</h2>' +
  '<div class="toolbar"><div class="field"><label for="report-month">Bulan</label><select id="report-month">' + monthOptions + '</select></div>' +
  '<div class="field"><label for="trend-range">Rentang tren</label><select id="trend-range">' +
  '<option value="11"' + (ui.trendRange === '11' ? ' selected' : '') + '>11 bulan (Jan–Nov 2026)</option>' +
  '<option value="6"' + (ui.trendRange === '6' ? ' selected' : '') + '>6 bulan terakhir</option>' +
  '</select></div></div>' +
  '<div class="grid-3" style="margin-bottom:14px">' +
  '<div class="stat"><div class="label">Pemasukan ' + monthLabelID(ui.reportMonth) + '</div><div class="value">' + formatIDR(t.income) + '</div></div>' +
  '<div class="stat"><div class="label">Pengeluaran</div><div class="value">' + formatIDR(t.spending) + '</div></div>' +
  '<div class="stat"><div class="label">Ditabung</div><div class="value positive">' + formatIDR(t.saved) + '</div></div></div>' +
  horizontalBars(catRows, { aria: 'pengeluaran ' + monthLabelID(ui.reportMonth) + ' per kategori' }) +
  '<p class="chart-note">Kategori terbesar: ' + escHtml(top.label) + ' (' + formatIDR(top.value) + ', ' + Math.round((top.value / t.spending) * 100) + '% dari pengeluaran bulan itu).</p></section>' +
  '<section class="card"><h2>Tren pemasukan vs pengeluaran</h2>' + lineChart(shown) +
  '<p class="chart-note">Rata-rata pengeluaran ' + formatIDR(avgSpend) + '/bulan, rata-rata tabungan ' + formatIDR(avgSave) + '/bulan sepanjang 2026.</p></section>' +
  '<section class="card"><h2>Pengeluaran per bulan</h2>' + verticalBars(monthSpend) +
  '<p class="chart-note">Agustus 2026 paling tinggi (' + formatIDR(10320000) + ') karena ada biaya masuk sekolah; November paling hemat (' + formatIDR(t.spending) + ').</p></section>' +
  '<section class="card"><h2>Sumber angka acuan</h2><ul>' +
  REFERENCES.map(function (r) { return '<li>' + escHtml(r.text) + ' <span class="muted">— ' + escHtml(r.source) + '</span></li>'; }).join('') +
  '</ul><p class="small muted">Angka keluarga Santoso adalah contoh yang konsisten untuk keperluan situs ini; angka BPS adalah data resmi yang dikutip apa adanya.</p></section>';
}
