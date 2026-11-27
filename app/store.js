// DanaKeluarga — penyimpanan dan hitungan. Data contoh dimuat sekali, lalu setiap
// perubahan (tambah, ubah, hapus, tandai lunas, tambah dana) tersimpan di localStorage
// peramban dan langsung mengubah semua halaman.
const STORE_KEY = 'danakeluarga-v1';
const SAMPLE_MONTH = '2026-11';

function deepCopy(v) { return JSON.parse(JSON.stringify(v)); }

function seedState() {
  return {
    income: deepCopy(SEED_INCOME),
    transactions: deepCopy(SEED_TRANSACTIONS),
    budgets: CATEGORIES.map(function (c) { return { id: c.id, budget: c.budget }; }),
    goals: deepCopy(SEED_GOALS),
    bills: deepCopy(SEED_BILLS),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.income)) return parsed;
    }
  } catch (e) { /* penyimpanan rusak atau diblokir: pakai data contoh */ }
  return seedState();
}

let state = loadState();

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* abaikan */ }
}

function resetState() {
  state = seedState();
  saveState();
}

function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
}

function categoryById(id) {
  for (let i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i];
  return { id: id, name: id, color: '#94a3b8', budget: 0 };
}

function monthKeyOf(isoDate) { return isoDate.slice(0, 7); }

function monthLabelID(key) {
  const parts = key.split('-');
  return MONTH_NAMES[parseInt(parts[1], 10) - 1] + ' ' + parts[0];
}

// Ringkasan satu bulan: pemasukan, pengeluaran, per kategori, jumlah transaksi.
function totalsForMonth(key) {
  let income = 0, spending = 0;
  const byCategory = {};
  CATEGORIES.forEach(function (c) { byCategory[c.id] = 0; });
  state.income.forEach(function (r) { if (monthKeyOf(r.date) === key) income += r.amount; });
  let count = 0;
  state.transactions.forEach(function (t) {
    if (monthKeyOf(t.date) !== key) return;
    spending += t.amount;
    if (byCategory[t.category] === undefined) byCategory[t.category] = 0;
    byCategory[t.category] += t.amount;
    count++;
  });
  return { income: income, spending: spending, saved: income - spending, byCategory: byCategory, count: count };
}

// Tren Januari–November 2026; November selalu dihitung dari transaksi (jadi mutakhir).
function trendPoints() {
  const nov = totalsForMonth(SAMPLE_MONTH);
  return TREND.map(function (m) {
    return { label: m.month, income: m.income, spending: m.spending };
  }).concat([{ label: 'Nov 2026', income: nov.income, spending: nov.spending }]);
}

// Rincian kategori satu bulan (Juni–November 2026) untuk halaman laporan.
function categoryTotalsForMonth(key) {
  if (key === SAMPLE_MONTH) return totalsForMonth(key).byCategory;
  const parts = key.split('-');
  const idx = parseInt(parts[1], 10) - 1;
  const monthNamesShort = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const row = TREND.find(function (m) { return m.month === monthNamesShort[idx] + ' ' + parts[0]; });
  return row && row.byCategory ? row.byCategory : null;
}

function budgetFor(id) {
  for (let i = 0; i < state.budgets.length; i++) if (state.budgets[i].id === id) return state.budgets[i].budget;
  return categoryById(id).budget;
}

function addTransaction(tx) {
  tx.id = uid('t');
  state.transactions.push(tx);
  state.transactions.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  saveState();
  return tx;
}

function updateTransaction(id, patch) {
  for (let i = 0; i < state.transactions.length; i++) {
    if (state.transactions[i].id === id) {
      state.transactions[i] = Object.assign({}, state.transactions[i], patch);
      saveState();
      return state.transactions[i];
    }
  }
  return null;
}

function deleteTransaction(id) {
  state.transactions = state.transactions.filter(function (t) { return t.id !== id; });
  saveState();
}

function setBudget(id, amount) {
  for (let i = 0; i < state.budgets.length; i++) {
    if (state.budgets[i].id === id) { state.budgets[i].budget = amount; saveState(); return; }
  }
  state.budgets.push({ id: id, budget: amount });
  saveState();
}

function addToGoal(id, amount) {
  for (let i = 0; i < state.goals.length; i++) {
    if (state.goals[i].id === id) {
      state.goals[i].saved = Math.min(state.goals[i].target, state.goals[i].saved + amount);
      saveState();
      return state.goals[i];
    }
  }
  return null;
}

function addGoal(name, target) {
  const g = { id: uid('g'), name: name, target: target, saved: 0, note: 'Target baru keluarga Santoso' };
  state.goals.push(g);
  saveState();
  return g;
}

function toggleBill(id) {
  for (let i = 0; i < state.bills.length; i++) {
    if (state.bills[i].id === id) { state.bills[i].paid = !state.bills[i].paid; saveState(); return state.bills[i]; }
  }
  return null;
}

function unpaidBills() {
  return state.bills.filter(function (b) { return !b.paid; });
}

// Unduh transaksi sebagai CSV (berkas dibuat di peramban, tanpa jaringan).
function transactionsCSV(rows) {
  const head = 'Tanggal,Kategori,Keterangan,Jumlah (Rp)\n';
  const body = rows.map(function (t) {
    const note = '"' + String(t.note).replace(/"/g, '""') + '"';
    return [t.date, categoryById(t.category).name, note, t.amount].join(',');
  }).join('\n');
  return head + body + '\n';
}

function downloadFile(filename, text, mime) {
  const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}
