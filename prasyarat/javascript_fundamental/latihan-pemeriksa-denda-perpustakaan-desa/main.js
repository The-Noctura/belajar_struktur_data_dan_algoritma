// // nilai konstanta
// const batasHariPinjam = 7;
// const besarCicilanPerKunjungan = 2000;
// const batasDendaUntukPenangguhan = 6000;
// const kodeAnggotaYangDiCari = null;

// // data awal
// const dataAnggotaPerpustakaan = [
//   {
//     no: 1,
//     kode: "A01",
//     nama: "Ratna",
//     kategori: "U",
//     jumlahBuku: 2,
//     lamaPinjam: 5,
//   },
//   {
//     no: 2,
//     kode: "A02",
//     nama: "Dimas",
//     kategori: "P",
//     jumlahBuku: 3,
//     lamaPinjam: "10",
//   },
//   {
//     no: 3,
//     kode: "A03",
//     nama: "Bu Sari",
//     kategori: "L",
//     jumlahBuku: 1,
//     lamaPinjam: 12,
//   },
//   {
//     no: 4,
//     kode: "A04",
//     nama: "Eko",
//     kategori: "U",
//     jumlahBuku: 2,
//     lamaPinjam: "7",
//   },
//   {
//     no: 5,
//     kode: "A05",
//     nama: "TIka",
//     kategori: "P",
//     jumlahBuku: 1,
//     lamaPinjam: null,
//   },
//   {
//     no: 6,
//     kode: "A06",
//     nama: "Hendra",
//     kategori: "U",
//     jumlahBuku: 4,
//     lamaPinjam: "14",
//   },
//   {
//     no: 7,
//     kode: "A07",
//     nama: "Wulan",
//     kategori: "U",
//     jumlahBuku: 4,
//     lamaPinjam: undefined,
//   },
//   {
//     no: 1,
//     kode: "A01",
//     nama: "Ratna",
//     kategori: "U",
//     jumlahBuku: 2,
//     lamaPinjam: 5,
//   },
// ];

// function laporanPerAnggota(data) {
//   let lamaPinjamNormalisasi =
//     data.lamaPinjam == null ? "-" : parseInt(data.lamaPinjam);
//   let tarif = 0;
//   let dendaAnggota = 0;
//   let statusAnggota = "";

//   if (data.lamaPinjam > batasHariPinjam) {
//     let hariTerlambat = data.lamaPinjam - 7;
//     if (data.kategori === "U") {
//       tarif = 500;
//     } else if (data.kategori === "P") {
//       tarif = 300;
//     } else {
//       tarif = 0;
//     }

//     dendaAnggota = hariTerlambat * tarif * data.jumlahBuku;
//   }

//   if (dendaAnggota > batasDendaUntukPenangguhan) {
//     statusAnggota = "Ditangguhkan";
//   } else if (data.lamaPinjam > batasHariPinjam) {
//     statusAnggota = "Terlambat";
//   } else if (data.lamaPinjam == null) {
//     statusAnggota = "Belum Kembali";
//   } else if (data.lamaPinjam <= batasHariPinjam) {
//     statusAnggota = "Tepat Waktu";
//   }

//   console.log(
//     `${data.no} | ${data.kode} | ${data.nama} | ${data.kategori} | ${data.jumlahBuku} buku | lama ${lamaPinjamNormalisasi} hari ${statusAnggota} | Denda ${dendaAnggota}`,
//   );
// }

// function ringkasan(data) {
//   let totalDenda = 0;
//   let totalBelumKembali = 0;
//   let jumlahTotalLamaPinjam = 0;
//   let kodeDitangguhkan = "";
//   let dendaAnggota = 0;
//   let statusAnggota = "";

//   for (const item of data) {
//     if (item.lamaPinjam > batasHariPinjam) {
//       let hariTerlambat = item.lamaPinjam - 7;
//       if (item.kategori === "U") {
//         tarif = 500;
//       } else if (item.kategori === "P") {
//         tarif = 300;
//       } else {
//         tarif = 0;
//       }

//       dendaAnggota = hariTerlambat * tarif * item.jumlahBuku;
//       totalDenda += dendaAnggota;
//     }

//     if (dendaAnggota > batasDendaUntukPenangguhan) {
//       statusAnggota = "Ditangguhkan";
//     } else if (item.lamaPinjam > batasHariPinjam) {
//       statusAnggota = "Terlambat";
//     } else if (item.lamaPinjam == null) {
//       statusAnggota = "Belum Kembali";
//       totalBelumKembali += 1;
//     } else if (item.lamaPinjam <= batasHariPinjam) {
//       statusAnggota = "Tepat Waktu";
//     }

//     if (dendaAnggota > 6000) kodeDitangguhkan = item.kode;

//     if (item.lamaPinjam !== null) {
//       let temp = parseInt(item.lamaPinjam);
//       jumlahTotalLamaPinjam += temp;
//     }
//   }

//   console.log("RINGKASAN");
//   console.log(`Total denda: ${totalDenda}`);
//   console.log(`Belum kembali: ${totalBelumKembali}`);
//   console.log(`Rata-rata lama pinjam: ${jumlahTotalLamaPinjam / data.lenght}`);
//   console.log(`Ditangguhkan: ${kodeDitangguhkan}`);
// }

// console.log("LAPORAN DENDA PERPUSTAKAAN DESA");
// console.log("==================================================");
// for (const item of dataAnggotaPerpustakaan) {
//   laporanPerAnggota(item);
// }
// console.log("==================================================");
// ringkasan(dataAnggotaPerpustakaan);

// nanti lgi
