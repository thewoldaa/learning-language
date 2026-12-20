#!/usr/bin/env node
// tools/libinfo.js — ringkasan isi Pustaka (data/lib + data/pkg).
// Pakai: node tools/libinfo.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.join(__dirname, '..', 'data');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(dir, 'core.js'), 'utf8'), ctx);
const LIBMETA = vm.runInContext('LIBMETA', ctx);
const PKGMETA = vm.runInContext('PKGMETA', ctx);

let tl = 0, tp = 0;
for (const id of Object.keys(LIBMETA)) tl += LIBMETA[id];
for (const id of Object.keys(PKGMETA)) tp += PKGMETA[id];
console.log('Pustaka nama (dokumentasi resmi):');
for (const id of Object.keys(LIBMETA)) console.log('  ' + id.padEnd(6), String(LIBMETA[id]).padStart(8));
console.log('  TOTAL ', tl);
console.log('Indeks paket:');
for (const id of Object.keys(PKGMETA)) console.log('  ' + id.padEnd(6), String(PKGMETA[id]).padStart(8));
console.log('  TOTAL ', tp);
console.log('Gabungan:', tl + tp);
