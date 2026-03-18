// Membuat data mahasiswa dalam bentuk array (bisa banyak data)
let daftarMahasiswa = [
    { nama: "Budi", nim: 124567, foto : "img/budi.jpg",absensi: 60, tugas: 60, uts: 40, uas: 50 },
    { nama: "Siti", nim: 124568, foto : "img/siti.jpg",absensi: 70, tugas: 80, uts: 65, uas: 60 },
    { nama: "Andi", nim: 124569, foto : "img/andi.jpg",absensi: 50, tugas: 60, uts: 55, uas: 40 },
    { nama: "beri", nim: 124570, foto : "img/beri.jpg",absensi: 100, tugas: 95, uts: 80, uas: 60 },
    { nama: "jony", nim: 124571, foto : "img/jony.jpg",absensi: 100, tugas: 100, uts: 96, uas: 90 }
];
// Array ini berisi object, tiap object mewakili 1 mahasiswa

// Membuat object bobot nilai
let bobot = {
    absensi: 0.10,
    tugas: 0.20,
    uts: 0.30,
    uas: 0.40
};
// Ini menentukan persentase tiap nilai

// Function utama untuk memproses semua data
function prosesNilai() {

    // Mengambil elemen HTML dengan id "output"
    let output = document.getElementById("output");

    // Mengosongkan isi sebelumnya agar tidak menumpuk
    output.innerHTML = "";

    // Looping setiap mahasiswa dalam array
    daftarMahasiswa.forEach(function(mhs) {

        // Menghitung nilai akhir berdasarkan bobot
        let nilaiAkhir =
            (mhs.absensi * bobot.absensi) +
            (mhs.tugas * bobot.tugas) +
            (mhs.uts * bobot.uts) +
            (mhs.uas * bobot.uas);

        // Membuat variabel grade kosong
        let grade = "";

        // Percabangan untuk menentukan grade
        if (nilaiAkhir >= 85) {
            grade = "A";
        } else if (nilaiAkhir >= 75) {
            grade = "B";
        } else if (nilaiAkhir >= 60) {
            grade = "C";
        } else if (nilaiAkhir >= 50) {
            grade = "D";
        } else {
            grade = "E";
        }

        // Menentukan status kelulusan dengan ternary operator
        let status = (nilaiAkhir >= 60) ? "Lulus" : "Tidak Lulus";

        // Menambahkan hasil ke dalam HTML
       output.innerHTML += `
    <div class="card ${grade}">
        <img src="${mhs.foto}" class="foto">

        <div class="data">
            <strong> ${mhs.nama} </strong><br>
            NIM : ${mhs.nim} </br>
            Nilai Akhir : ${nilaiAkhir.toFixed(2)} <br>
            Grade : ${grade} <br>
            <span class = "status ${status === "Lulus"? "lulus" : "tidak"}"> ${status} </span>
        </div>
    </div>
`; });
    }