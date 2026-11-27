# DanaKeluarga — Anggaran Rumah Tangga

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Dexxcuyy-gaming/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Dexxcuyy-gaming/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga untuk Keluarga Santoso (4 orang, Jakarta): dashboard
pemasukan vs pengeluaran, tabel transaksi yang bisa dicari, diurutkan, ditambah, diubah
dan dihapus, perencana anggaran per kategori, target tabungan, pengingat tagihan, dan
laporan dengan bagan SVG buatan tangan. Semua angka contoh konsisten untuk November 2026;
angka pembanding nasional dikutip dari BPS (Susenas 2024, Indikator Kesejahteraan Rakyat
2024, Profil Kemiskinan Maret 2024) dan UMP DKI Jakarta.

## Menjalankan

```sh
# Sajikan app/ dengan server statis apa pun, lalu buka di Chrome desktop atau ponsel:
python3 -m http.server --directory app 8080
# atau: npx serve app
```

Tanpa langkah build, tanpa permintaan jaringan — `app/index.html` dan semua yang
dimuatnya adalah berkas di bawah `app/`. Data tersimpan di localStorage peramban.

## Menyerahkan

`main.ts` (Node 22, pustaka standar saja) menyalin `app/` dan `screenshots/` ke
`$MAKEFUN_OUTPUT_DIR` dan menulis `dossier.json` dengan pustaka
`vendor/makefun-frontend.ts` yang dibundel.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yx4cwefm&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
