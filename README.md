# Office virtual Wills

Kantor 3D buat owner Wills Coffee. Tiap ruangan dijaga satu Moka Boy yang nyiapin laporan. Owner bisa tanya dulu, lalu pilih Setuju atau Tunda.

Repo ini tempat kode dan aplikasi HP-nya. Halaman lengkapnya, yang bisa buat jawab dan tanya, ada di Claude dan cuma bisa dibuka owner.

## Isi

| File | Isinya |
|---|---|
| `office/index.html` | Halaman dan tampilannya |
| `office/js/office.js` | Panel laporan, keputusan, tanya, dan musik |
| `office/js/kantor.js` | Bangunan 3D, kamera, jam, suasana pagi sampai malam, kegiatan Moka Boy |
| `office/js/moka.js` | Karakter Moka Boy dan Moka Girl 3D beserta gerakannya |
| `office/js/data.contoh.js` | Data contoh, sekaligus contoh bentuk datanya |
| `office/moka/` | Gambar Moka Boy dan logo |
| `office/musik-jazz.mp3` | Musik latar, dibuat dari `alat/musik-jazz.py` |

## Aplikasi HP (Wills Office)

Folder `app/` isinya aplikasi yang siap dipasang di layar HP. Isinya disusun `aplikasi/rakit.py` dari kode office yang sama, jadi jangan diedit langsung.

Tiap HP bikin kuncinya sendiri. Laporan dikirim dalam keadaan terkunci ke `app/data/` dan cuma bisa dibuka di HP yang terdaftar.

## Data

Laporan yang asli ada di `office/js/data.js`. File itu sengaja nggak ikut disimpan di sini. Tanpa file itu, halamannya jalan pakai data contoh.

Jangan simpan omzet, data karyawan, PIN, password, atau token di repo ini.

## Coba di komputer

```
cd office
python3 -m http.server 8000
```

Buka `http://localhost:8000`. Tanya-jawab dan laporan pagi cuma jalan di dalam Claude.

## Pihak lain

- Three.js 0.147 (MIT), dimuat dari jsDelivr
- Suara alat musik: FluidR3 GM (MIT)
- Font Barlow (SIL OFL), dari Google Fonts
- Logo Wills dan Moka Boy milik Wills Coffee
