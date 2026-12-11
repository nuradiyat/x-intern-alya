# Stage Clear, Alya! 🎮

Website kenang-kenangan untuk Alya yang sudah selesai magang. Isinya foto kenangan dan guestbook, tempat semua orang bisa menulis pesan.

## Isi folder

```
index.html        → halaman utama
style.css         → semua tampilan
script.js         → CONFIG (teks & foto) + logika halaman
api/comments.js   → server komentar (Vercel Function + Supabase)
supabase.sql      → perintah untuk membuat tabel komentar
photos/           → taruh foto di sini
package.json
```

## 1. Masukkan foto

Taruh foto di folder `photos/` dengan nama berikut:

- `alya.jpg` → foto utama Alya (bagian Farewell, sebaiknya potret/vertikal)
- `foto-1.jpg` sampai `foto-12.jpg` → foto kenangan

Selama fotonya belum ada, website menampilkan gambar placeholder. Sebelum upload, kecilkan foto dulu (lebar ±1200px, misalnya lewat squoosh.app) supaya website cepat dibuka.

## 2. Edit teks

Buka `script.js`, lalu ubah bagian `CONFIG` di paling atas: nama kantor, peran, durasi magang, pesan, caption tiap foto, dan link (opsional).

Jumlah foto bebas. Kalau mau menambah atau mengurangi, cukup tambah atau hapus baris di `photos: [...]`.

## 3. Deploy ke Vercel

**Cara A: lewat GitHub (disarankan)**
1. Upload folder ini ke repo GitHub baru.
2. Buka vercel.com, pilih **Add New → Project**, lalu import repo tersebut.
3. Framework Preset: **Other**. Biarkan pengaturan lainnya, lalu klik **Deploy**.

**Cara B: lewat terminal**
```bash
npm i -g vercel
vercel        # jalankan di dalam folder ini
vercel --prod
```

## 4. Hubungkan database komentar: Supabase (gratis)

1. Buka supabase.com, login dengan GitHub, lalu klik **New project**. Isi nama, buat password database, pilih region **Singapore**, lalu klik **Create**.
2. Buka menu **SQL Editor → New query**, tempel isi file `supabase.sql`, lalu klik **Run**.
3. Salin dua nilai berikut:
   - **Project URL** (`https://xxxx.supabase.co`), dari tombol **Connect** atau **Project Settings → Data API**
   - **Secret key** / **service_role key**, dari **Project Settings → API Keys**
4. Di Vercel, buka project lalu **Settings → Environment Variables**, dan tambahkan:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = secret key
5. Buka **Deployments → ⋯ → Redeploy**.

Secret key hanya boleh disimpan di Vercel. Jangan masukkan ke `script.js`.

Kalau database belum terhubung, website tetap jalan dalam **mode demo**: komentar hanya tersimpan di browser masing-masing.

Semua komentar bisa dilihat di Supabase lewat **Table Editor → comments**, dan bisa dihapus langsung dari sana.

## 5. (Opsional) Hapus komentar yang tidak pantas

1. Di Vercel, buka **Settings → Environment Variables**, tambahkan `ADMIN_KEY` dengan isi kata sandi bebas, lalu redeploy.
2. Buka website dengan alamat `https://nama-web.vercel.app/?admin=KATA_SANDI`.
3. Tombol × akan muncul di setiap pesan. Klik untuk menghapus.

## Fitur

- Hero bergaya game piksel dengan foto melayang (bergerak mengikuti mouse)
- Poster "Farewell & Best Wishes"
- Papan gabus "Internship Journey" berisi polaroid (klik untuk memperbesar)
- Galeri melengkung yang bisa digeser, diklik panahnya, atau berjalan otomatis
- Guestbook berbentuk buku catatan: pengunjung bisa memilih warna kertas, dan pesan tampil sebagai sticky note
- Anti-spam: batas 3 pesan per menit per orang dan jebakan bot
- Responsif di HP dan menghormati pengaturan "kurangi animasi"

## Coba di komputer sendiri

```bash
npx serve .          # komentar berjalan dalam mode demo
# atau, dengan database aktif:
vercel dev
```
