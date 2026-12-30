/**
 * WILLS OFFICE: SERVER APLIKASI OFFICE VIRTUAL (OF1230-1, 30 Des 2026)
 *
 * Dipasang di Apps Script milik Sheet "WILLS OFFICE". Tugasnya cuma dua:
 * mengirim isi Sheet ini ke aplikasi setelah sandinya benar, dan mencatat
 * jawaban Setuju/Tunda serta pertanyaan owner ke Sheet ini juga.
 * Tidak membaca dan tidak mengubah file Wills yang lain.
 *
 * Cara pasang
 * 1. Hapus isi Kode.gs bawaan, tempel semua isi ini, simpan.
 * 2. Buka lagi Sheet-nya, tunggu menu "Wills Office" muncul di atas.
 * 3. Wills Office, Atur sandi. Izinkan, lalu isi sandi minimal 10 huruf/angka.
 * 4. Apps Script: Terapkan, Deployment baru, Aplikasi web.
 *    Jalankan sebagai: Saya. Yang punya akses: Siapa saja.
 */
const OF = { VERSI: 'OF1230-1', MAKS: 20000, HARI: 60, PUTAR: 400, SESI: 5 };
const OFT = { ruang: 'Ruangan', laporan: 'Laporan', putus: 'Keputusan', omzet: 'Omzet outlet', tanya: 'Pertanyaan', set: 'Setelan' };

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Wills Office')
    .addItem('Atur sandi', 'OFFICE_SANDI')
    .addItem('Keluarkan semua HP', 'OFFICE_KELUARKAN')
    .addItem('Cek pemasangan', 'OFFICE_CEK')
    .addToUi();
}

function doGet() { return ContentService.createTextOutput('Wills Office ' + OF.VERSI); }

function doPost(e) {
  let hasil;
  try {
    const isi = String(e && e.postData && e.postData.contents || '');
    if (!isi || isi.length > OF.MAKS) throw ofGalat_('ISI', 'Permintaannya nggak valid.');
    const b = JSON.parse(isi), pintu = { halo: () => ({ versi: OF.VERSI }), masuk: ofMasuk_, ambil: ofAmbil_, putus: ofPutus_, tanya: ofTanya_, keluar: ofKeluar_ };
    if (!b || typeof b.f !== 'string' || !Object.prototype.hasOwnProperty.call(pintu, b.f) || !Array.isArray(b.a) || b.a.length > 4) throw ofGalat_('ISI', 'Permintaannya nggak valid.');
    const v = pintu[b.f].apply(null, b.a);
    hasil = { wills: 1, v: v === undefined ? null : v };
  } catch (x) {
    hasil = { wills: 1, e: x && x.kode ? x.message : 'Servernya lagi bermasalah. Coba lagi sebentar, ya.', k: x && x.kode || 'SERVER' };
    if (!(x && x.kode)) console.error(x && x.stack || x);
  }
  return ContentService.createTextOutput(JSON.stringify(hasil)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- Sandi dan sesi ---------- */
function ofGalat_(kode, pesan) { const x = new Error(pesan); x.kode = kode; return x; }
function ofProp_() { return PropertiesService.getScriptProperties(); }
function ofBaca_(k, d) { try { return JSON.parse(ofProp_().getProperty(k)) || d; } catch (x) { return d; } }
function ofHex_(b) { return b.map(n => ((n + 256) % 256).toString(16).padStart(2, '0')).join(''); }
function ofSha_(t) { return ofHex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(t), Utilities.Charset.UTF_8)); }
function ofAcak_(sandi, garam) { let h = garam + '|' + sandi; for (let i = 0; i < OF.PUTAR; i++) h = ofSha_(garam + h); return h; }
function ofSama_(a, b) { a = String(a); b = String(b); let d = a.length ^ b.length; for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0); return d === 0; }
function ofKunci_(kerja) { const l = LockService.getScriptLock(); if (!l.tryLock(15000)) throw ofGalat_('SIBUK', 'Servernya lagi sibuk. Coba lagi sebentar, ya.'); try { return kerja(); } finally { l.releaseLock(); } }

function ofMasuk_(sandi) {
  return ofKunci_(() => {
    const s = ofBaca_('OF_SANDI', null), kini = Date.now();
    if (!s) throw ofGalat_('BELUM', 'Sandinya belum diatur. Buka Sheet WILLS OFFICE, menu Wills Office, Atur sandi.');
    const g = ofBaca_('OF_GAGAL', { n: 0, sampai: 0 });
    if (g.sampai > kini) throw ofGalat_('TUNGGU', 'Kebanyakan salah sandi. Coba lagi ' + Math.ceil((g.sampai - kini) / 60000) + ' menit lagi, ya.');
    const t = String(sandi == null ? '' : sandi).slice(0, 200);
    if (!ofSama_(ofAcak_(t, s.garam), s.hash)) {
      g.n++; if (g.n >= 5) { g.sampai = kini + Math.min(240, 15 * Math.pow(2, Math.floor(g.n / 5) - 1)) * (g.n % 5 === 0 ? 60000 : 0); }
      ofProp_().setProperty('OF_GAGAL', JSON.stringify(g));
      throw ofGalat_('SALAH', 'Sandinya salah.');
    }
    ofProp_().deleteProperty('OF_GAGAL');
    const token = Utilities.getUuid() + Utilities.getUuid(), sesi = ofBaca_('OF_SESI', []).filter(x => x.s > kini).slice(-(OF.SESI - 1));
    sesi.push({ h: ofSha_(token), s: kini + OF.HARI * 864e5 }); ofProp_().setProperty('OF_SESI', JSON.stringify(sesi));
    return { token: token };
  });
}
function ofJaga_(token) {
  const h = ofSha_(String(token || '')), kini = Date.now();
  if (!ofBaca_('OF_SESI', []).some(x => x.s > kini && ofSama_(x.h, h))) throw ofGalat_('MASUK', 'Masuk dulu, ya.');
}
function ofKeluar_(token) { return ofKunci_(() => { const h = ofSha_(String(token || '')); ofProp_().setProperty('OF_SESI', JSON.stringify(ofBaca_('OF_SESI', []).filter(x => x.h !== h))); return true; }); }

/* ---------- Isi Sheet ---------- */
function ofTab_(n) { const t = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(n); if (!t) throw ofGalat_('TAB', 'Tab ' + n + ' nggak ketemu di Sheet WILLS OFFICE.'); return t; }
function ofBaris_(n) { return ofTab_(n).getDataRange().getDisplayValues().slice(1).map(r => r.map(c => String(c).trim())); }
function ofAman_(t) { t = String(t); return /^[=+\-@\t\r]/.test(t) ? "'" + t : t; }

function ofAmbil_(token) {
  ofJaga_(token);
  const set = {}; ofBaris_(OFT.set).forEach(r => { if (r[0]) set[r[0]] = r[1]; });
  const R = ofBaris_(OFT.ruang).filter(r => r[0]).map(r => ({ k: r[0], n: r[1], nm: r[2] || undefined, t: r[3], d: r[4], x: r[5], o: r[6], s: [r[7], r[8]].filter(Boolean), m: /^girl [12]$/i.test(r[9] || '') ? 'girl' + r[9].slice(-1) : undefined, kosong: /^kosong$/i.test(r[9] || '') ? 1 : undefined, f: [], p: [], w: set.waktu || '' }));
  const cari = {}; R.forEach(r => { cari[r.k] = r; });
  ofBaris_(OFT.laporan).forEach(r => { const q = cari[r[0]]; if (q && (r[1] || r[2])) { q.f.push([r[1], r[2]]); if (r[3]) q.w = r[3]; } });
  const urut = [], putusan = {};
  ofBaris_(OFT.putus).forEach(r => { const q = cari[r[1]]; if (!q || !/^[\w-]{1,40}$/.test(r[0]) || !r[2]) return; q.p.push({ id: r[0], t: r[2], h: r[3] }); urut.push(r[0]); const j = r[4].toLowerCase(); if (j === 'setuju') putusan[r[0]] = 'ya'; else if (j === 'tunda') putusan[r[0]] = 'tunda'; });
  if (cari.jual) cari.jual.b = ofBaris_(OFT.omzet).filter(r => r[0]).map(r => [r[0], Number(r[1].replace(/\D/g, '')) || 0, Number(r[2].replace(/\D/g, '')) || 0]);
  R.push({ k: 'kamu', n: 'Ruang owner', t: 'Ini yang nunggu jawabanmu, dari yang paling mepet. Belum yakin? Tanya dulu aja.', owner: 1 });
  const tanya = ofBaris_(OFT.tanya).filter(r => r[0]).slice(-60).map(r => ({ id: r[0], topik: r[2], q: r[4], j: r[5] }));
  return { data: { awal: set.waktu || '', owner: [set.owner1 || 'Owner 1', set.owner2 || 'Owner 2'], isi: { mesin: set.mesin, tim: set.tim, tahap1: set.tahap1, batang: set.batang }, urut: urut, R: R }, putusan: putusan, tanya: tanya, tautan: /^https:\/\/claude\.ai\//.test(set.tautan || '') ? set.tautan : '' };
}

function ofWaktu_() { return Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd/MM/yyyy HH:mm'); }

function ofPutus_(token, id, v) {
  ofJaga_(token);
  if (['ya', 'tunda', ''].indexOf(v) < 0) throw ofGalat_('ISI', 'Pilihannya nggak dikenal.');
  return ofKunci_(() => {
    const t = ofTab_(OFT.putus), i = ofBaris_(OFT.putus).findIndex(r => r[0] === String(id));
    if (i < 0) throw ofGalat_('HILANG', 'Keputusan ini udah nggak ada di daftar.');
    t.getRange(i + 2, 5, 1, 2).setValues([[v === 'ya' ? 'Setuju' : v === 'tunda' ? 'Tunda' : '', v ? "'" + ofWaktu_() : '']]);
    return true;
  });
}

function ofTanya_(token, topik, q) {
  ofJaga_(token);
  q = String(q || '').trim().slice(0, 300); topik = String(topik || '').slice(0, 200);
  if (!q) throw ofGalat_('ISI', 'Pertanyaannya masih kosong.');
  return ofKunci_(() => {
    const ada = ofBaris_(OFT.tanya), tunggu = ada.filter(r => r[0] && !r[5]).length;
    if (tunggu >= 30) throw ofGalat_('PENUH', 'Udah ada 30 pertanyaan yang belum dijawab. Tunggu dijawab dulu, ya.');
    const id = 'T' + Date.now().toString(36);
    ofTab_(OFT.tanya).appendRow([id, "'" + ofWaktu_(), ofAman_(topik), ofAman_(topik.split('|')[1] || ''), ofAman_(q), '', '']);
    return { id: id };
  });
}

/* ---------- Dipakai owner dari menu ---------- */
function OFFICE_SANDI() {
  const ui = SpreadsheetApp.getUi(), a = ui.prompt('Atur sandi Wills Office', 'Minimal 10 karakter, jangan sama dengan PIN kasir. HP yang sudah masuk akan diminta masuk lagi.', ui.ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui.Button.OK) return;
  const s = a.getResponseText();
  if (s.length < 10 || /^\d+$/.test(s)) { ui.alert('Belum disimpan. Sandinya minimal 10 karakter dan jangan angka semua.'); return; }
  const garam = Utilities.getUuid() + Utilities.getUuid();
  ofProp_().setProperty('OF_SANDI', JSON.stringify({ garam: garam, hash: ofAcak_(s, garam) }));
  ofProp_().deleteProperty('OF_SESI'); ofProp_().deleteProperty('OF_GAGAL');
  ui.alert('Sandinya sudah disimpan.');
}
function OFFICE_KELUARKAN() { ofProp_().deleteProperty('OF_SESI'); SpreadsheetApp.getUi().alert('Semua HP sudah dikeluarkan. Masuk lagi pakai sandi.'); }
function OFFICE_CEK() {
  const salah = Object.keys(OFT).filter(k => !SpreadsheetApp.getActiveSpreadsheet().getSheetByName(OFT[k])).map(k => 'Tab ' + OFT[k] + ' belum ada');
  if (!ofBaca_('OF_SANDI', null)) salah.push('Sandi belum diatur');
  SpreadsheetApp.getUi().alert(salah.length ? 'BELUM SIAP:\n- ' + salah.join('\n- ') : 'AMAN. Tinggal Terapkan, Deployment baru, Aplikasi web.');
}
