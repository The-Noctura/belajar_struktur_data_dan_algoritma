# Pemeriksa Denda Perpustakaan Desa

> Program console Node.js yang memeriksa catatan peminjaman buku sebuah perpustakaan desa, menghitung denda keterlambatan tiap anggota, lalu membuat laporan, ringkasan, dan simulasi cicilan pelunasan.

## Alasan Pemilihan Tema

Perpustakaan desa dipilih karena aturannya dapat dipahami siapa pun tanpa pengetahuan khusus: buku dipinjam, dikembalikan, dan terlambat dikenai denda. Tema ini alami membutuhkan seluruh materi kursus:

- Catatan peminjaman berbentuk object dan array (tipe data).
- Tarif denda yang berbeda menurut kategori anggota membutuhkan percabangan, termasuk switch.
- Keterlambatan dan status menuntut perbandingan serta logika.
- Catatan lama peminjaman yang kadang tersimpan sebagai teks atau kosong menuntut type conversion dan pemilihan antara == dan ===.
- Memeriksa banyak anggota, mencari satu anggota berdasarkan kode, dan mencicil denda sampai lunas menuntut perulangan.

Tema ini bukan tema klise dan tidak memerlukan aturan bisnis yang rumit.

## Tujuan Belajar

Setelah menyelesaikan projek ini, Anda diharapkan mampu:

1. Menentukan kapan sebuah nilai cukup dideklarasikan dengan const dan kapan harus dengan let.
2. Menjelaskan perilaku JavaScript ketika angka, teks, null, dan undefined bertemu dalam operasi aritmetika dan perbandingan.
3. Memilih antara == dan === berdasarkan bentuk data yang dihadapi.
4. Memilih jenis perulangan yang sesuai dengan kebutuhan.
5. Memecah pekerjaan menjadi function dengan parameter dan return yang jelas.

## Gambaran Besar

Perpustakaan menyimpan tujuh catatan peminjaman di dalam program. Setiap anggota meminjam sejumlah buku dan mengembalikannya setelah beberapa hari. Bila melewati batas 7 hari, anggota dikenai denda per hari per buku, dengan tarif sesuai kategori anggota. Program lalu:

1. mencetak laporan per anggota,
2. mencetak ringkasan keseluruhan,
3. mencantumkan anggota yang keanggotaannya ditangguhkan,
4. mencari satu anggota berdasarkan kode, dan
5. mensimulasikan cicilan denda anggota tersebut.

Program berjalan sekali dari awal sampai akhir tanpa masukan dari pengguna. Kode anggota yang dicari ditulis sebagai satu nilai tetap di bagian atas program, sehingga Anda dapat mengubahnya untuk menjalankan kasus uji.

## Data Awal

Data awal terdiri dari tujuh catatan yang tertanam di dalam program, disimpan sebagai array berisi object sederhana. Setiap object memiliki lima properti.

| No  | kode | nama    | kategori | jumlahBuku | lamaPinjam                           |
| --- | ---- | ------- | -------- | ---------- | ------------------------------------ |
| 1   | A01  | Ratna   | U        | 2          | 5                                    |
| 2   | A02  | Dimas   | P        | 3          | "10"                                 |
| 3   | A03  | Bu Sari | L        | 1          | 12                                   |
| 4   | A04  | Eko     | U        | 2          | "7"                                  |
| 5   | A05  | Tika    | P        | 1          | null                                 |
| 6   | A06  | Hendra  | U        | 4          | "14"                                 |
| 7   | A07  | Wulan   | U        | 1          | (properti tidak ditulis sama sekali) |

Bentuk setiap nilai:

| Properti   | Bentuk  | Keterangan                                                                                                                                                        |
| ---------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| kode       | teks    | Pengenal anggota, misalnya "A01".                                                                                                                                 |
| nama       | teks    | Nama anggota.                                                                                                                                                     |
| kategori   | teks    | Satu huruf: "U" (umum), "P" (pelajar), atau "L" (lansia).                                                                                                         |
| jumlahBuku | angka   | Banyak buku yang dipinjam.                                                                                                                                        |
| lamaPinjam | beragam | Banyak hari buku dipinjam. Tersimpan sebagai angka (catatan 1, 3), teks berisi angka (catatan 2, 4, 6), null (catatan 5), atau tidak ada sama sekali (catatan 7). |

Nilai tetap lain yang dipakai program:

| Nilai                         | Isi                               |
| ----------------------------- | --------------------------------- |
| Batas hari pinjam             | 7                                 |
| Besar cicilan per kunjungan   | 2000                              |
| Batas denda untuk penangguhan | 6000                              |
| Kode anggota yang dicari      | Dapat diubah untuk tiap kasus uji |

## Kebutuhan Fungsional

1. **Laporan per anggota.** Sebagai petugas, saya melihat satu baris laporan bernomor untuk setiap anggota berisi kode, nama, kategori, jumlah buku, lama pinjam, status, dan denda.
2. **Ringkasan.** Sebagai petugas, saya melihat total seluruh denda, banyaknya anggota yang belum mengembalikan buku, dan rata-rata lama pinjam anggota yang sudah mengembalikan.
3. **Daftar penangguhan.** Sebagai petugas, saya melihat kode semua anggota berstatus Ditangguhkan, atau keterangan bahwa tidak ada.
4. **Pencarian anggota.** Sebagai petugas, saya memberi satu kode anggota dan melihat baris ringkasan anggota tersebut, atau pesan bahwa kode tidak ditemukan.
5. **Simulasi cicilan.** Sebagai petugas, untuk anggota yang ditemukan pada kebutuhan 4, saya melihat rincian kunjungan pembayaran cicilan denda sampai lunas beserta jumlah kunjungannya, bila anggota tersebut masih berdenda.

## Aturan

1. **Keterlambatan.** Batas pinjam adalah 7 hari. Anggota terlambat bila lama pinjam lebih dari 7 hari; tepat 7 hari belum dianggap terlambat. Hari terlambat adalah lama pinjam dikurangi 7. Anggota yang lama pinjamnya kosong (null maupun tidak ada) dianggap belum mengembalikan buku: tidak dikenai denda dan tidak dihitung dalam rata-rata lama pinjam.
2. **Tarif per hari per buku menurut kategori.** Umum (U) 500, pelajar (P) 300, lansia (L) 0 (bebas denda). Kategori lain tidak ada pada data awal.
3. **Denda.** Denda adalah hari terlambat dikalikan tarif dikalikan jumlah buku. Anggota yang tidak terlambat atau belum mengembalikan buku berdenda 0.
4. **Status.** Setiap anggota memiliki tepat satu status, dengan urutan pemeriksaan sebagai berikut:
   - **Belum Kembali**, bila buku belum dikembalikan.
   - **Ditangguhkan**, bila denda sebesar 6000 atau lebih.
   - **Terlambat**, bila lama pinjam melebihi batas (walaupun dendanya 0).
   - **Tepat Waktu**, untuk selain itu.
5. **Cicilan.** Denda dilunasi dengan cicilan 2000 per kunjungan; pada kunjungan terakhir, pembayaran sebesar sisa denda bila sisa kurang dari 2000. Cicilan hanya diproses untuk anggota yang dendanya lebih dari 0. Untuk anggota berdenda 0 (termasuk yang berstatus Belum Kembali), program hanya mencetak keterangan bahwa cicilan tidak diperlukan.

## Contoh Keluaran

Contoh berikut untuk data awal dengan kode yang dicari A06. Anda bebas menggunakan tata letak yang berbeda selama isinya sama.

```text
LAPORAN DENDA PERPUSTAKAAN DESA
1. A01 | Ratna | U | 2 buku | lama 5 hari | Tepat Waktu | denda 0
2. A02 | Dimas | P | 3 buku | lama 10 hari | Terlambat | denda 2700
3. A03 | Bu Sari | L | 1 buku | lama 12 hari | Terlambat | denda 0
4. A04 | Eko | U | 2 buku | lama 7 hari | Tepat Waktu | denda 0
5. A05 | Tika | P | 1 buku | lama - | Belum Kembali | denda 0
6. A06 | Hendra | U | 4 buku | lama 14 hari | Ditangguhkan | denda 14000
7. A07 | Wulan | U | 1 buku | lama - | Belum Kembali | denda 0

RINGKASAN
Total denda: 16700
Belum kembali: 2 anggota
Rata-rata lama pinjam: 9.6 hari
Ditangguhkan: A06

PENCARIAN KODE A06
Ditemukan: A06 | Hendra | U | 4 buku | lama 14 hari | Ditangguhkan | denda 14000
Kunjungan 1: bayar 2000, sisa 12000
Kunjungan 2: bayar 2000, sisa 10000
Kunjungan 3: bayar 2000, sisa 8000
Kunjungan 4: bayar 2000, sisa 6000
Kunjungan 5: bayar 2000, sisa 4000
Kunjungan 6: bayar 2000, sisa 2000
Kunjungan 7: bayar 2000, sisa 0
Total kunjungan: 7
```

## Kasus Uji

Kolom "Jebakan" bernilai Ya bila kasus tersebut menguji perilaku khas JavaScript pada data yang bentuknya tidak seragam.

| No  | Masukan                                                               | Keluaran yang diharapkan                                                                                         | Jebakan |
| --- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | Data awal (ringkasan)                                                 | Total denda 16700; belum kembali 2 anggota; rata-rata lama pinjam 9.6 hari; ditangguhkan: A06                    | Ya      |
| 2   | Kode dicari: A02                                                      | Terlambat, denda 2700. Cicilan: kunjungan 1 bayar 2000 sisa 700; kunjungan 2 bayar 700 sisa 0; total 2 kunjungan | Ya      |
| 3   | Kode dicari: A06                                                      | Ditangguhkan, denda 14000. Cicilan 7 kunjungan, tiap kunjungan 2000, sisa akhir 0                                | Tidak   |
| 4   | Kode dicari: A03 (kasus tepi: lansia, terlambat, denda 0)             | Terlambat, denda 0. Keterangan bahwa cicilan tidak diperlukan                                                    | Tidak   |
| 5   | Kode dicari: A04 (kasus tepi: tepat di batas, tersimpan sebagai teks) | Tepat Waktu, denda 0. Keterangan bahwa cicilan tidak diperlukan                                                  | Ya      |
| 6   | Kode dicari: A05 (kasus tepi: nilai null)                             | Belum Kembali, denda 0. Keterangan bahwa cicilan tidak diperlukan                                                | Ya      |
| 7   | Kode dicari: A07 (kasus tepi: properti tidak ada)                     | Belum Kembali, denda 0. Keterangan bahwa cicilan tidak diperlukan                                                | Ya      |
| 8   | Kode dicari: A99                                                      | Pesan bahwa anggota dengan kode A99 tidak ditemukan; tidak ada cicilan                                           | Tidak   |

## Kriteria Selesai

- [ ] Program berjalan dengan Node.js tanpa galat dan tanpa masukan interaktif.
- [ ] Data awal berisi tujuh catatan persis seperti tabel.
- [ ] Laporan per anggota menampilkan ketujuh baris dengan status dan denda yang benar.
- [ ] Ringkasan menampilkan total denda, jumlah belum kembali, rata-rata lama pinjam, dan daftar penangguhan.
- [ ] Pencarian dan simulasi cicilan benar untuk kode A02, A03, A04, A05, A06, A07, dan kode yang tidak ada.
- [ ] Nilai yang tidak pernah berubah dideklarasikan dengan const, dan hanya nilai yang berubah dengan let.
- [ ] Perhitungan dan keputusan dikelompokkan dalam function dengan parameter dan return yang jelas.
- [ ] Semua kasus uji menghasilkan keluaran yang diharapkan.

## Pertanyaan Refleksi

1. Mengapa lama pinjam yang tersimpan sebagai teks tidak membuat perhitungan denda gagal, tetapi dapat membuat hasil berbeda dari dugaan ketika nilai-nilai lama pinjam dijumlahkan? Jelaskan alasannya.
2. Mengapa null dan undefined, yang sama-sama berarti kosong, dapat menghasilkan nilai yang berbeda ketika dipakai dalam operasi aritmetika? Apa akibatnya bagi penentuan status Belum Kembali?
3. Pada pemeriksaan batas 7 hari dan pemeriksaan nilai kosong, apakah Anda memilih == atau ===? Jelaskan mengapa pilihan itu tepat untuk bentuk data yang ada.
4. Variabel mana saja pada program Anda yang harus dideklarasikan dengan let, dan apa yang terjadi bila Anda menggantinya dengan const?

## Alat Bantu di Luar Materi

| Alat bantu | Penjelasan                                                                                                                         |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| .length    | Mengembalikan banyaknya elemen dalam array, berguna untuk mengetahui kapan pencarian dengan indeks sudah melewati elemen terakhir. |
| .push()    | Menambahkan satu elemen ke akhir array, berguna untuk mengumpulkan kode anggota yang ditangguhkan.                                 |

## Tantangan Tambahan Opsional

1. Tambahkan kategori anggota baru "G" (guru) dengan tarif 400 per hari per buku, lalu pastikan seluruh keluaran lain tetap benar.
2. Tampilkan nama anggota dengan denda terbesar, dan tentukan sendiri perilaku yang masuk akal bila ada dua anggota berdenda sama besar.

## Peta Cakupan

| No  | Materi                  | Bagian soal tempat materi dibutuhkan                                                                                                                                                                                                                                                        |
| --- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Variabel: let dan const | Nilai tetap (batas hari, cicilan, batas penangguhan) versus penampung total, jumlah, dan sisa denda yang berubah                                                                                                                                                                            |
| 2   | Operator                | Selisih hari, perkalian denda, penjumlahan total, pembagian rata-rata, sisa cicilan, perbandingan batas, logika pada status, penggabungan teks pada baris laporan, ternary pada tampilan lama pinjam kosong                                                                                 |
| 3   | Tipe data               | Catatan sebagai object dalam array, kategori sebagai teks, jumlah buku sebagai angka, null dan undefined pada lama pinjam, pembacaan dengan titik, indeks, dan for..of                                                                                                                      |
| 4   | Type conversion         | Lama pinjam bertipe teks pada pengurangan, perbandingan, dan penjumlahan; konversi eksplisit dengan Number, parseInt, atau String                                                                                                                                                           |
| 5   | Equality                | Pemeriksaan nilai kosong, pemeriksaan tepat 7 hari pada nilai bertipe teks, dan pencocokan kode anggota                                                                                                                                                                                     |
| 6   | Conditional             | if, else if, else untuk status dan penangguhan; switch untuk tarif per kategori                                                                                                                                                                                                             |
| 7   | Perulangan              | for pada laporan bernomor (indeks menjadi nomor urut); for..of pada ringkasan dan daftar penangguhan; while pada pencarian kode; while atau do..while pada simulasi cicilan (denda dijamin lebih dari 0 sebelum simulasi dimulai, sehingga sekurang-kurangnya satu kunjungan pasti terjadi) |
| 8   | Function                | Function untuk menghitung denda, menentukan status, mencari anggota, dan mensimulasikan cicilan; arrow function untuk perhitungan pendek seperti tarif                                                                                                                                      |
