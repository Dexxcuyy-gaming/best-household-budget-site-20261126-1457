// DanaKeluarga — bagan SVG buatan tangan. Tanpa pustaka, tanpa jaringan:
// setiap bagan adalah string SVG yang disisipkan ke halaman.
const NS = 'http://www.w3.org/2000/svg';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Batang horizontal: [{ label, value, color }], diurutkan dari yang terbesar.
function horizontalBars(rows, opts) {
  const o = opts || {};
  const w = o.width || 640;
  const rowH = 34;
  const labelW = o.labelWidth || 132;
  const max = Math.max.apply(null, rows.map(function (r) { return r.value; }).concat([1]));
  const h = rows.length * rowH + 8;
  let s = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Diagram batang ' + esc(o.aria || 'pengeluaran per kategori') + '">';
  rows.forEach(function (r, i) {
    const y = 8 + i * rowH;
    const bw = Math.max(2, (w - labelW - 118) * (r.value / max));
    s += '<text x="0" y="' + (y + 15) + '" font-size="13" fill="#1c2b28">' + esc(r.label) + '</text>';
    s += '<rect x="' + labelW + '" y="' + y + '" width="' + Math.round(bw) + '" height="20" rx="4" fill="' + r.color + '"/>';
    s += '<text x="' + (labelW + bw + 8) + '" y="' + (y + 15) + '" font-size="13" font-weight="700" fill="#1c2b28">' + esc(formatShortIDR(r.value)) + '</text>';
  });
  return s + '</svg>';
}

// Garis tren dua seri: pemasukan (hijau) dan pengeluaran (merah).
// points: [{ label, income, spending }]
function lineChart(points, opts) {
  const o = opts || {};
  const w = 640, h = 300, padL = 58, padR = 14, padT = 16, padB = 34;
  const all = [];
  points.forEach(function (p) { all.push(p.income, p.spending); });
  const max = Math.max.apply(null, all) * 1.08;
  const min = 0;
  const x = function (i) { return padL + (i * (w - padL - padR)) / Math.max(1, points.length - 1); };
  const y = function (v) { return padT + (1 - (v - min) / (max - min)) * (h - padT - padB); };
  let s = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Tren pemasukan dan pengeluaran bulanan">';
  for (let g = 0; g <= 4; g++) {
    const v = (max / 4) * g;
    const gy = y(v);
    s += '<line x1="' + padL + '" y1="' + gy + '" x2="' + (w - padR) + '" y2="' + gy + '" stroke="#d8e0dc" stroke-width="1"/>';
    s += '<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" font-size="11" fill="#5b6b66" text-anchor="end">' + formatShortIDR(v) + '</text>';
  }
  const line = function (key, color) {
    return '<polyline points="' + points.map(function (p, i) { return x(i).toFixed(1) + ',' + y(p[key]).toFixed(1); }).join(' ') +
      '" fill="none" stroke="' + color + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  };
  s += line('income', '#0b6e5d') + line('spending', '#dc2626');
  points.forEach(function (p, i) {
    s += '<circle cx="' + x(i) + '" cy="' + y(p.income) + '" r="4" fill="#0b6e5d"/>';
    s += '<circle cx="' + x(i) + '" cy="' + y(p.spending) + '" r="4" fill="#dc2626"/>';
    const anchor = i === 0 ? 'start' : (i === points.length - 1 ? 'end' : 'middle');
    s += '<text x="' + x(i) + '" y="' + (h - 12) + '" font-size="12" fill="#5b6b66" text-anchor="' + anchor + '">' + esc(p.label) + '</text>';
  });
  s += '</svg>';
  s += '<div class="legend"><span><span class="cat-dot" style="background:#0b6e5d"></span>Pemasukan</span>' +
    '<span><span class="cat-dot" style="background:#dc2626"></span>Pengeluaran</span></div>';
  return s;
}

// Batang tegak per bulan: [{ label, value }].
function verticalBars(rows, opts) {
  const o = opts || {};
  const w = 640, h = 260, padB = 30, padT = 26;
  const max = Math.max.apply(null, rows.map(function (r) { return r.value; }).concat([1])) * 1.1;
  const bw = Math.min(64, (w - 20) / rows.length * 0.6);
  const gap = (w - 20) / rows.length;
  let s = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="Pengeluaran per bulan">';
  rows.forEach(function (r, i) {
    const bh = (h - padB - padT) * (r.value / max);
    const bx = 10 + i * gap + (gap - bw) / 2;
    const by = h - padB - bh;
    s += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + (r.color || '#0b6e5d') + '"/>';
    s += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" font-size="12" font-weight="700" fill="#1c2b28" text-anchor="middle">' + esc(formatShortIDR(r.value)) + '</text>';
    s += '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (h - 10) + '" font-size="12" fill="#5b6b66" text-anchor="middle">' + esc(r.label) + '</text>';
  });
  return s + '</svg>';
}
