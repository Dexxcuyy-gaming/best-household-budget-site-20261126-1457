// DanaKeluarga — program penyerahan (Node 22, pustaka standar saja).
// Menyalin app/ dan screenshots/ dari samping berkas ini ke direktori keluaran,
// lalu menulis /output/dossier.json memakai pustaka make.fun yang dibundel.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Batas yang dipakai penilai untuk situs ini: paling banyak 4 tangkapan layar
// @ 256 KiB, app/ paling banyak 993 berkas dan 16 MiB. Program ini hanya menyalin
// dan menulis — tidak membaca jam, jaringan, atau apa pun di luar repositori —
// sehingga dua kali jalan menghasilkan dossier yang sama persis. Tangkapan layar
// ikut disalin apa adanya; dossier.json ditulis ulang dari hasil salinan itu.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(name) {
  const from = join(repoRoot, name);
  if (!existsSync(from)) return;
  cpSync(from, join(outDir, name), { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('app');
copyTree('screenshots');
writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, DOSSIER_CAPS));
