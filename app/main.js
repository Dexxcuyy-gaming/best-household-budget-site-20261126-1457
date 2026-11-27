// DanaKeluarga — perute dan pengikat kejadian. Halaman dipilih dari hash di URL
// (#/, #/transaksi, #/anggaran, #/tabungan, #/tagihan, #/laporan), jadi setiap
// bagian situs bisa dibuka lewat tautan dan tombol kembali peramban tetap bekerja.
const ROUTES = {
  '': renderDashboard,
  '/': renderDashboard,
  '/transaksi': renderTransactions,
  '/anggaran': renderBudget,
  '/tabungan': renderGoals,
  '/tagihan': renderBills,
  '/laporan': renderReports,
};

function currentRoute() {
  const h = window.location.hash || '#/';
  return h.slice(1) || '/';
}

function render() {
  const route = currentRoute();
  const fn = ROUTES[route] || renderDashboard;
  const view = document.getElementById('view');
  view.innerHTML = fn();
  document.querySelectorAll('.main-nav a').forEach(function (a) {
    const key = a.getAttribute('data-nav');
    const active = (route === '/' && key === 'dashboard') || ('/' + key) === route;
    if (active) a.classList.add('active'); else a.classList.remove('active');
  });
  bindView(route);
  window.scrollTo(0, 0);
}

function bindView(route) {
  if (route === '/transaksi') {
    renderTxTableInto();
    const form = document.getElementById('tx-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const id = document.getElementById('tx-id').value;
      const patch = {
        date: document.getElementById('tx-date').value,
        category: document.getElementById('tx-category').value,
        note: document.getElementById('tx-note').value.trim(),
        amount: Math.round(Number(document.getElementById('tx-amount').value)),
      };
      if (!patch.date || !patch.note || !(patch.amount > 0)) return;
      if (id) updateTransaction(id, patch); else addTransaction(patch);
      form.reset();
      document.getElementById('tx-id').value = '';
      document.getElementById('tx-date').value = '2026-11-27';
      document.getElementById('tx-submit').textContent = 'Simpan transaksi';
      document.getElementById('tx-cancel').hidden = true;
      document.getElementById('tx-form-note').textContent = 'Tersimpan — dashboard dan anggaran sudah diperbarui.';
      renderTxTableInto();
    });
    document.getElementById('tx-cancel').addEventListener('click', function () {
      form.reset();
      document.getElementById('tx-id').value = '';
      document.getElementById('tx-date').value = '2026-11-27';
      document.getElementById('tx-submit').textContent = 'Simpan transaksi';
      this.hidden = true;
      document.getElementById('tx-form-note').textContent = '';
    });
    document.getElementById('tx-search').addEventListener('input', function () {
      ui.txSearch = this.value;
      renderTxTableInto();
    });
    document.getElementById('tx-filter').addEventListener('change', function () {
      ui.txCategory = this.value;
      renderTxTableInto();
    });
    document.getElementById('tx-sort').addEventListener('change', function () {
      ui.txSort = this.value;
      renderTxTableInto();
    });
  }
  if (route === '/tabungan') {
    document.getElementById('goal-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('goal-name').value.trim();
      const target = Math.round(Number(document.getElementById('goal-target').value));
      if (!name || !(target > 0)) return;
      addGoal(name, target);
      render();
    });
  }
  if (route === '/laporan') {
    document.getElementById('report-month').addEventListener('change', function () {
      ui.reportMonth = this.value;
      render();
    });
    document.getElementById('trend-range').addEventListener('change', function () {
      ui.trendRange = this.value;
      render();
    });
  }
}

// Semua tombol aksi memakai data-action, ditangani di satu tempat.
document.addEventListener('click', function (e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.getAttribute('data-action');
  const id = btn.getAttribute('data-id');
  if (action === 'delete-tx') {
    deleteTransaction(id);
    renderTxTableInto();
  } else if (action === 'edit-tx') {
    const t = state.transactions.find(function (x) { return x.id === id; });
    if (!t) return;
    document.getElementById('tx-id').value = t.id;
    document.getElementById('tx-date').value = t.date;
    document.getElementById('tx-category').value = t.category;
    document.getElementById('tx-note').value = t.note;
    document.getElementById('tx-amount').value = t.amount;
    document.getElementById('tx-submit').textContent = 'Simpan perubahan';
    document.getElementById('tx-cancel').hidden = false;
    document.getElementById('tx-form-note').textContent = 'Mengubah transaksi ' + formatDateID(t.date) + ' — ' + t.note + '.';
    document.getElementById('tx-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (action === 'save-budget') {
    const input = document.getElementById('bg-' + id);
    const amount = Math.round(Number(input.value));
    if (amount >= 0) { setBudget(id, amount); render(); }
  } else if (action === 'add-goal-funds') {
    const input = document.getElementById('add-' + id);
    const amount = Math.round(Number(input.value));
    if (amount > 0) { addToGoal(id, amount); render(); }
  } else if (action === 'toggle-bill') {
    toggleBill(id);
    render();
  } else if (action === 'download-csv') {
    downloadFile('transaksi-november-2026.csv', transactionsCSV(filteredTransactions()), 'text/csv;charset=utf-8');
  }
});

// Daftar sumber di kaki halaman, dari data.js.
(function fillFooter() {
  const ul = document.getElementById('footer-refs');
  ul.innerHTML = REFERENCES.map(function (r) {
    return '<li>' + r.text + ' — <strong>' + r.source + '</strong></li>';
  }).join('');
  document.getElementById('reset-data').addEventListener('click', function () {
    resetState();
    render();
    window.scrollTo(0, 0);
  });
})();

window.addEventListener('hashchange', render);
render();
